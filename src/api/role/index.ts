
import type { AxiosRequestConfig } from 'axios'
import { RoleSave, RoleList, RoleInfo } from './types'
    export * from './types'
import { http } from '~/utils/http'

export enum API {
  ROLE_SAVE = '/admin/role/save',
  ROLE_LIST = '/admin/role/list',
  ROLE_INFO = '/admin/role/info',
  ROLE_DEL = '/admin/role/del'
}

/**
 * 角色新增、修改接口 role:save
 */
export function roleSaveApi(data?: any, config?: AxiosRequestConfig) {
  return http.post<RoleSave>(API.ROLE_SAVE, data, config)
}
      

/**
 * 角色列表接口 role:list
 */
export function roleListApi(data?: any, config?: AxiosRequestConfig) {
  return http.post<DataList<RoleList>>(API.ROLE_LIST, data, config)
}
      

/**
 * 角色详情接口 role:info
 */
export function roleInfoApi(data?: any, config?: AxiosRequestConfig) {
  return http.post<RoleInfo>(API.ROLE_INFO, data, config)
}
      

/**
 * 角色删除接口 role:del
 */
export function roleDelApi(data?: any, config?: AxiosRequestConfig) {
  return http.post(API.ROLE_DEL, data, config)
}
      