
import type { AxiosRequestConfig } from 'axios'
import { ProjectLogList, ProjectList, ProjectInfo } from './types'
    export * from './types'
import { http } from '~/utils/http'

export enum API {
  PROJECT_LOG_LIST = '/admin/project/log/list',
  PROJECT_LIST = '/admin/project/list',
  PROJECT_INFO = '/admin/project/info'
}

/**
 * 项目日志接口  project:log:list
 */
export function projectLogListApi(data?: any, config?: AxiosRequestConfig) {
  return http.post<DataList<ProjectLogList>>(API.PROJECT_LOG_LIST, data, config)
}
      

/**
 * 项目列表接口 project:list
 */
export function projectListApi(data?: any, config?: AxiosRequestConfig) {
  return http.post<DataList<ProjectList>>(API.PROJECT_LIST, data, config)
}
      

/**
 * 项目详情接口 project:info
 */
export function projectInfoApi(data?: any, config?: AxiosRequestConfig) {
  return http.post<ProjectInfo>(API.PROJECT_INFO, data, config)
}
      