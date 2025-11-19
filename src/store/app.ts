import { defineStore } from 'pinia'

import { store } from './pinia'
import type { DictInfo } from '~/api/dict'
import { dictInfoApi } from '~/api/dict'

interface State {
  /**
   * 菜单折叠
   */
  isCollapse: boolean

  /**
   * 是否准备好
   */
  isReady: boolean

  /**
   * 字典
   */
  dict: DictInfo

}

export const useAppStore = defineStore('app', {
  state: (): State => ({
    isCollapse: false,

    isReady: false,

    dict: {},
  }),

  actions: {
    async getDictInfo() {
      const { data } = await dictInfoApi()
      this.dict = data
    },
  },

})

export function useAppStoreWithOut() {
  return useAppStore(store)
}
