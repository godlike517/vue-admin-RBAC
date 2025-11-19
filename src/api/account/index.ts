
import type { AxiosRequestConfig } from 'axios'
import { AccountList, AccountInfo } from './types'
    export * from './types'
import { http } from '~/utils/http'

export enum API {
  ACCOUNT_SAVE = '/admin/account/save',
  ACCOUNT_PWD_RESET = '/admin/account/pwd/reset',
  ACCOUNT_LIST = '/admin/account/list',
  ACCOUNT_INFO = '/admin/account/info',
  ACCOUNT_ENABLE = '/admin/account/enable',
  ACCOUNT_DEL = '/admin/account/del'
}

/**
 * 用户信息修改接口 account:save
 */
export function accountSaveApi(data?: any, config?: AxiosRequestConfig) {
  return http.post(API.ACCOUNT_SAVE, data, config)
}
      

/**
 * 重置密码接口
 */
export function accountPwdResetApi(data?: any, config?: AxiosRequestConfig) {
  return http.post(API.ACCOUNT_PWD_RESET, data, config)
}
      

/**
 * 账号列表接口 account:list
 */
export function accountListApi(data?: any, config?: AxiosRequestConfig) {
  return http.post<DataList<AccountList>>(API.ACCOUNT_LIST, data, config)
}
      

/**
 * 用户详情接口 account:info
 */
export function accountInfoApi(data?: any, config?: AxiosRequestConfig) {
  return http.post<AccountInfo>(API.ACCOUNT_INFO, data, config)
}
      

/**
 * 账号启用、禁用接口
 */
export function accountEnableApi(data?: any, config?: AxiosRequestConfig) {
  return http.post(API.ACCOUNT_ENABLE, data, config)
}
      

/**
 * 删除用户接口 account:del
 */
export function accountDelApi(data?: any, config?: AxiosRequestConfig) {
  return http.post(API.ACCOUNT_DEL, data, config)
}
      