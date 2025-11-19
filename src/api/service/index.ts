
import type { AxiosRequestConfig } from 'axios'
import { ServiceCategoryList } from './types'
    export * from './types'
import { http } from '~/utils/http'

export enum API {
  SERVICE_CATEGORY_SAVE = '/admin/service/category/save',
  SERVICE_CATEGORY_LIST = '/admin/service/category/list',
  SERVICE_CATEGORY_DEL = '/admin/service/category/del'
}

/**
 * 品类新增/修改接口 service:category:save
 */
export function serviceCategorySaveApi(data?: any, config?: AxiosRequestConfig) {
  return http.post(API.SERVICE_CATEGORY_SAVE, data, config)
}
      

/**
 * 服务类型列表接口
 */
export function serviceCategoryListApi(data?: any, config?: AxiosRequestConfig) {
  return http.post<ServiceCategoryList[]>(API.SERVICE_CATEGORY_LIST, data, config)
}
      

/**
 * 品类删除接口 service:category:del
 */
export function serviceCategoryDelApi(data?: any, config?: AxiosRequestConfig) {
  return http.post(API.SERVICE_CATEGORY_DEL, data, config)
}
      