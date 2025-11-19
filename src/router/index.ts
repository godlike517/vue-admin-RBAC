import type { RouteRecordRaw } from 'vue-router'
import type { App } from 'vue'
import { createRouter, createWebHashHistory } from 'vue-router'

import Layout from '~/layouts/Layout.vue'

export const constantRouteList: RouteRecordRaw[] = [
  {
    path: '/error',
    component: () => import('~/views/error.vue'),
    name: 'Error',
    meta: {
      hidden: true,
    },
  },
  {
    path: '/login',
    component: () => import('~/views/login.vue'),
    name: 'Login',
    meta: {
      hidden: true,
    },
  },
  {
    path: '/',
    component: Layout,
    name: 'Root',
    meta: {
      hidden: true,
    },
    children: [
      {
        path: '',
        name: 'RootIndex',
        component: () => import('~/views/root.vue'),
      },
    ],
  },

  {
    path: '/user',
    component: Layout,
    name: 'UserRoot',
    meta: {
      hidden: true,
      title: '个人中心',
    },
    children: [
      {
        path: '',
        name: 'User',
        component: () => import('~/views/user/index.vue'),
      },
    ],
  },

  {
    path: '/balance',
    component: Layout,
    name: 'balanceRoot',
    meta: {
      hidden: true,
      title: '平台余额',
    },
    children: [
      {
        path: '',
        name: 'Balance',
        component: () => import('~/views/balance/index.vue'),
      },
    ],
  },

  // {
  //   path: '/sys1',
  //   component: Layout,
  //   name: 'Sys1',
  //   meta: {
  //     title: '系统管理',
  //   },
  //   children: [
  //     {
  //       path: 'permission',
  //       name: '_Permission',
  //       component: () => import('~/views/permission/index.vue'),
  //       meta: {
  //         title: '菜单管理',
  //       },
  //     },
  //     {
  //       path: 'role',
  //       name: '_Role',
  //       component: () => import('~/views/role/index.vue'),
  //       meta: {
  //         title: '角色',
  //       },
  //     },
  //   ],
  // },
]

const routes = [
  ...constantRouteList,
]

export const router = createRouter({
  history: createWebHashHistory(import.meta.env.VITE_PUBLIC_PATH),
  routes,
  scrollBehavior: () => ({ left: 0, top: 0 }),
})

function getConstantRouteNameList(routeList) {
  const constantRouteNameList: string[] = []

  const fn = (list) => {
    list.forEach((route) => {
      constantRouteNameList.push(route.name as string)

      if (route.children)
        fn(route.children)
    })
  }

  fn(routeList)

  return constantRouteNameList
}

// reset router
export function resetRouter() {
  const WHITE_LIST = getConstantRouteNameList(routes)

  router.getRoutes()
    .forEach((route) => {
      const { name } = route

      if (name && !WHITE_LIST.includes(name as string))
        router.hasRoute(name) && router.removeRoute(name)
    })
}

export function setupRouter(app: App) {
  app.use(router)
}

export { Layout }
