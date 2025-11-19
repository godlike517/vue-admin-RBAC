
import type { AxiosRequestConfig } from 'axios'
import { DeptListAll } from './types'
    export * from './types'
import { http } from '~/utils/http'

export enum API {
  DEPT_SAVE = '/admin/dept/save',
  DEPT_LIST_ALL = '/admin/dept/list/all',
  DEPT_DEL = '/admin/dept/del'
}

/**
 * 新增、修改权限接口 dept:save
 */
export function deptSaveApi(data?: any, config?: AxiosRequestConfig) {
  return http.post(API.DEPT_SAVE, data, config)
}
      

/**
 * 部门列表接口（所有） dept:list:all
 */
export function deptListAllApi(data?: any, config?: AxiosRequestConfig) {
  return http.post<DeptListAll[]>(API.DEPT_LIST_ALL, data, config)
}
      

/**
 * 部门删除接口（同步会删除所有子集） dept:del
 */
export function deptDelApi(data?: any, config?: AxiosRequestConfig) {
  return http.post(API.DEPT_DEL, data, config)
}
      