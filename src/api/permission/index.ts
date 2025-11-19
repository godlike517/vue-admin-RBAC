
import type { AxiosRequestConfig } from 'axios'
import { PermissionListAll, PermissionInfo } from './types'
    export * from './types'
import { http } from '~/utils/http'

export enum API {
  PERMISSION_SAVE = '/admin/permission/save',
  PERMISSION_LIST_ALL = '/admin/permission/list/all',
  PERMISSION_INFO = '/admin/permission/info',
  PERMISSION_DEL = '/admin/permission/del'
}

/**
 * 新增、修改权限接口 permission:save
 */
export function permissionSaveApi(data?: any, config?: AxiosRequestConfig) {
  return http.post(API.PERMISSION_SAVE, data, config)
}
      

/**
 * 权限列表接口（所有） permission:list:all
 */
export function permissionListAllApi(data?: any, config?: AxiosRequestConfig) {
  return http.post<PermissionListAll[]>(API.PERMISSION_LIST_ALL, data, config)
}
      

/**
 * 权限详情接口 permission:info
 */
export function permissionInfoApi(data?: any, config?: AxiosRequestConfig) {
  return http.post<PermissionInfo>(API.PERMISSION_INFO, data, config)
}
      

/**
 * 删除权限接口（同步会删除所有子集） permission:del
 */
export function permissionDelApi(data?: any, config?: AxiosRequestConfig) {
  return http.post(API.PERMISSION_DEL, data, config)
}
      