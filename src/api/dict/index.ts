
import type { AxiosRequestConfig } from 'axios'
import { DictItemList, DictInfo, DictCategoryList } from './types'
    export * from './types'
import { http } from '~/utils/http'

export enum API {
  DICT_ITEM_SAVE = '/admin/dict/item/save',
  DICT_ITEM_LIST = '/admin/dict/item/list',
  DICT_ITEM_DEL = '/admin/dict/item/del',
  DICT_INFO = '/admin/dict/info',
  DICT_CATEGORY_SAVE = '/admin/dict/category/save',
  DICT_CATEGORY_LIST = '/admin/dict/category/list',
  DICT_CATEGORY_DEL = '/admin/dict/category/del'
}

/**
 * 字典保存接口 dict:item:save
 */
export function dictItemSaveApi(data?: any, config?: AxiosRequestConfig) {
  return http.post(API.DICT_ITEM_SAVE, data, config)
}
      

/**
 * 字典列表接口 dict:item:list
 */
export function dictItemListApi(data?: any, config?: AxiosRequestConfig) {
  return http.post<DataList<DictItemList>>(API.DICT_ITEM_LIST, data, config)
}
      

/**
 * 字典删除接口 dict:item:del
 */
export function dictItemDelApi(data?: any, config?: AxiosRequestConfig) {
  return http.post(API.DICT_ITEM_DEL, data, config)
}
      

/**
 * 字典信息获取
 */
export function dictInfoApi(data?: any, config?: AxiosRequestConfig) {
  return http.post<DictInfo>(API.DICT_INFO, data, config)
}
      

/**
 * 字典类型保存接口 dict:category:save
 */
export function dictCategorySaveApi(data?: any, config?: AxiosRequestConfig) {
  return http.post(API.DICT_CATEGORY_SAVE, data, config)
}
      

/**
 * 字典类型列表接口 dict:category:list
 */
export function dictCategoryListApi(data?: any, config?: AxiosRequestConfig) {
  return http.post<DataList<DictCategoryList>>(API.DICT_CATEGORY_LIST, data, config)
}
      

/**
 * 字典类型删除接口 dict:category:del
 */
export function dictCategoryDelApi(data?: any, config?: AxiosRequestConfig) {
  return http.post(API.DICT_CATEGORY_DEL, data, config)
}
      