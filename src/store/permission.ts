import { defineStore } from 'pinia'
import type { RouteComponent, RouteRecordRaw } from 'vue-router'
import type { Component } from 'vue'
import { mapTree, merge } from 'xe-utils'
import { store } from './pinia'
import { Layout, constantRouteList, router } from '~/router'
import { managePermissionApi } from '~/api/manage'
import type { PermissionListAll } from '~/api/permission'

export interface State {
  /**
   * 权限列表 (当前用户)
   */
  permissionList: PermissionFormat[]

  /**
   * 是否添加权限路由
   */
  isAddPermissionRoutes: boolean

  /**
   * 权限路由
   */
  permissionRoutes: Recordable[]

  /**
   * 权限模块列表
   */
  permissionModList: string[]

  /**
   * 菜单列表 (当前用户)
   */
  menuList: Recordable[]
}

export const usePermissionStore = defineStore('permission', {
  state: (): State => ({
    permissionList: [],
    isAddPermissionRoutes: false,
    permissionRoutes: [],
    permissionModList: [],
    menuList: [],
  }),

  actions: {
    async getPermissionList() {
      const res = await managePermissionApi()

      this.permissionList = mapTree(res.data, (item) => {
        return permissionResponseFormat(item)
      })

      this.addPermissionRoutes(this.permissionList)

      return res
    },

    addPermissionRoutes(permissionList: Recordable[]) {
      const routeList = generateRouteList(permissionList)

      this.permissionRoutes = routeList

      routeList.forEach((route) => {
        router.addRoute(route)
      })

      router.addRoute({
        path: '/:path(.*)*',
        redirect: '/error',
      })

      this.menuList = genrateMenuList(routeList)

      this.isAddPermissionRoutes = true
    },
  },
})

export function usePermissionStoreWithOut() {
  return usePermissionStore(store)
}

const permissionStore = usePermissionStoreWithOut()

const views = import.meta.glob('~/views/**/*.vue')

function getViewComponent(path: string): Component | undefined {
  if (!path)
    return
  const componentPath = `/src/${path.replace(/^\/|\/$/, '')}.vue`

  const comModule: RouteComponent = views[componentPath]
  if (comModule)
    return comModule

  console.error(`未找到 ${componentPath} 文件`)
}

// 路由生成
export function generateRouteList(permissionList: Recordable[], parentPath = '/'): RouteRecordRaw[] {
  const routes: RouteRecordRaw[] = []

  const LAYOUT_MAP = {
    Layout,
  }

  for (const permission of permissionList) {
    if (permission.tag)
      permissionStore.permissionModList.push(permission.tag)

    if (permission.type !== 10 || !permission.name)
      continue

    const layoutName = permission.component.split('>')[0]

    const route: RouteRecordRaw = {
      path: `${parentPath}${permission.path.replace(/^\//, '')}`,
      name: permission.name,
      redirect: permission.redirect,
      meta: { ...permission.meta, title: permission.title },
      component: LAYOUT_MAP[layoutName],
      children: [],
    }

    if (permission.children && permission.children.length)
      route.children = generateRouteList(permission.children, '')

    // 布局
    if (permission.component.startsWith('Layout')) {
      // component: Layout>/views/root
      if (permission.component.includes('>')) {
        const viewComponent = getViewComponent(permission.component.split('>')[1])

        if (viewComponent) {
          route.name = `_${permission.name}`
          route.children = [{
            path: '',
            name: permission.name,
            component: viewComponent,
          }]
        }
      }
      else {
        route.component = LAYOUT_MAP[layoutName]
      }
    }

    // 组件
    else {
      route.component = getViewComponent(permission.component)
    }

    routes.push(route)
  }

  return routes
}

// 菜單生成
export function genrateMenuList(routeList: Recordable[]): RouteRecordRaw[] {
  const temp: any[] = [...constantRouteList, ...routeList]

  const fn = (list: Recordable[]) => {
    const menus: any[] = []

    list.forEach((menu) => {
      const meta = menu?.meta ?? {}

      if (meta.hidden)
        return

      if (menu.children && menu.children.length) {
        // 只有一个子路由 & 不是始终显示
        if (menu.children.length === 1 && !menu.meta?.alwaysShow) {
          menu = merge(menu, menu.children[0])
          menu.children = null
        }
        else {
          menu.children = fn(menu.children)
        }
      }

      menus.push(menu)
    })

    return menus
  }

  return fn(temp)
}

export interface PermissionFormat {
  businessPermissionId?: string
  permissionId?: string
  parentId: string
  type: string
  title: string
  tag: string
  apiTag: string
  sort: number
  isSystem?: number
  isInit?: number
  isApplyAll?: number

  path: string
  component: string
  name: string
  redirect: string
  meta: {
    title: string
    hidden: boolean
    alwaysShow: boolean
  }
  children?: PermissionFormat[]
}

// 接口字段
const permissionFields = ['parentId', 'type', 'isSystem', 'isInit', 'title', 'tag', 'apiTag', 'sort', 'isApplyAll']
// 自定义字段
const permissionCustomFields = ['path', 'component', 'name', 'redirect', 'meta']

/**
 * 请求返回格式
 */
export function permissionResponseFormat(item: any, idKey = 'permissionId'): PermissionFormat {
  const data = permissionFields.reduce((acc, cur) => {
    acc[cur] = item[cur]
    return acc
  }, {} as PermissionFormat)
  data[idKey] = item[idKey]
  data.children = item.children

  const json = JSON.parse(item.json)
  permissionCustomFields.forEach((cur) => {
    data[cur] = json[cur]
  })

  return data
}

/**
 * 权限请求格式
 */
export function permissionRequestFormat(data: any, idKey = 'permissionId'): Omit<PermissionListAll, 'children'> {
  const body = permissionFields.reduce((acc, cur) => {
    acc[cur] = data[cur]
    return acc
  }, {} as Omit<PermissionListAll, 'children'>)

  body[idKey] = data[idKey]
  body.json = JSON.stringify(data)
  body.title = data.meta.title

  return body
}
