import { router } from '.'
import { useTitle } from '~/hooks/useTitle'
import { useAppStoreWithOut } from '~/store/app'
import { usePermissionStoreWithOut } from '~/store/permission'
import { useUserStoreWithOut } from '~/store/user'

const WHITE_LIST = ['/login', '/error']

router.beforeEach(async (to, from, next) => {
  const appStore = useAppStoreWithOut()
  const userStore = useUserStoreWithOut()
  const permissionStore = usePermissionStoreWithOut()

  const token = userStore.getToken()

  // 未登录
  if (!token) {
    if (WHITE_LIST.includes(to.path)) {
      next()
      return
    }

    next({ path: '/login', replace: true, query: { redirect: to.path } })
    return
  }

  // 已登录
  if (to.path === '/login') {
    next({ path: from.fullPath })
    return
  }

  // 是否获取数据
  if (!appStore.isReady) {
    try {
      await Promise.all([
        userStore.getUserInfo(),
        permissionStore.getPermissionList(),
        appStore.getDictInfo(),
      ])

      appStore.isReady = true

      next({ path: to.path, params: to.params, query: to.query })
    }
    catch (error) {
      console.error(error)
    }
    return
  }

  next()
})

router.afterEach((to, _from) => {
  useTitle(to?.meta?.title as string)
})
