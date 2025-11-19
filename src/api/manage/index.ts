
import type { AxiosRequestConfig } from 'axios'
import { ManagePermission, ManageLogin, ManageInfo, ManageBalance } from './types'
    export * from './types'
import { http } from '~/utils/http'

export enum API {
  MANAGE_UPDATE = '/admin/manage/update',
  MANAGE_PWD_MODIFY = '/admin/manage/pwd/modify',
  MANAGE_PERMISSION = '/admin/manage/permission',
  MANAGE_LOGIN = '/admin/manage/login',
  MANAGE_INFO = '/admin/manage/info',
  MANAGE_BALANCE = '/admin/manage/balance'
}

/**
 * 用户信息修改接口
 */
export function manageUpdateApi(data?: any, config?: AxiosRequestConfig) {
  return http.post(API.MANAGE_UPDATE, data, config)
}
      

/**
 * 修改密码接口
 */
export function managePwdModifyApi(data?: any, config?: AxiosRequestConfig) {
  return http.post(API.MANAGE_PWD_MODIFY, data, config)
}
      

/**
 * 用户权限接口
 */
export function managePermissionApi(data?: any, config?: AxiosRequestConfig) {
  return http.post<ManagePermission[]>(API.MANAGE_PERMISSION, data, config)
}
      

/**
 * 登录接口
 */
export function manageLoginApi(data?: any, config?: AxiosRequestConfig) {
  return http.post<ManageLogin>(API.MANAGE_LOGIN, data, config)
}
      

/**
 * 用户详情接口
 */
export function manageInfoApi(data?: any, config?: AxiosRequestConfig) {
  return http.post<ManageInfo>(API.MANAGE_INFO, data, config)
}
      

/**
 * 余额查询接口
 */
export function manageBalanceApi(data?: any, config?: AxiosRequestConfig) {
  return http.post<ManageBalance>(API.MANAGE_BALANCE, data, config)
}
      