import { defineStore } from 'pinia'

import { store } from './pinia'
import { usePermissionStore } from './permission'
import { useAppStore } from './app'
import type { ManageInfo } from '~/api/manage'
import { getToken, removeToken, setToken } from '~/utils/auth'
import { manageInfoApi, manageLoginApi } from '~/api/manage'
import { resetRouter, router } from '~/router'

export interface State {
  token: string
  userInfo: Partial<ManageInfo>
  isGetUserInfo: boolean
}

export const useUserStore = defineStore('user', {
  state: (): State => ({
    token: getToken() ?? '',
    userInfo: {},
    isGetUserInfo: false,
  }),

  actions: {
    setToken(token: string) {
      this.token = token
      setToken(token)
    },

    getToken() {
      return this.token
    },

    removeToken() {
      this.token = ''
      removeToken()
    },

    async login(data: any) {
      const res = await manageLoginApi(data)

      this.setToken(res.data?.token)

      await this.getUserInfo()

      return res
    },

    logout() {
      const appStore = useAppStore()
      const permissionStore = usePermissionStore()

      this.removeToken()

      router.push('/login')

      this.$reset()
      appStore.$reset()
      permissionStore.$reset()

      resetRouter()
    },

    async getUserInfo() {
      const res = await manageInfoApi()

      this.userInfo = res.data

      this.isGetUserInfo = true

      return res
    },
  },
})

export function useUserStoreWithOut() {
  return useUserStore(store)
}
