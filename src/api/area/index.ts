
import type { AxiosRequestConfig } from 'axios'
import { AreaSave, AreaList, AreaListTree, AreaAmapListTree } from './types'
    export * from './types'
import { http } from '~/utils/http'

export enum API {
  AREA_SAVE = '/admin/area/save',
  AREA_LIST = '/admin/area/list',
  AREA_LIST_TREE = '/admin/area/list/tree',
  AREA_DEL = '/admin/area/del',
  AREA_AMAP_LIST_TREE = '/admin/area/amap/list/tree'
}

/**
 * 地区新增、修改接口 area:save
 */
export function areaSaveApi(data?: any, config?: AxiosRequestConfig) {
  return http.post<AreaSave>(API.AREA_SAVE, data, config)
}
      

/**
 * 获取城市区域列表接口
 */
export function areaListApi(data?: any, config?: AxiosRequestConfig) {
  return http.post<AreaList[]>(API.AREA_LIST, data, config)
}
      

/**
 * 获取城市区域列表接口(树结构)
 */
export function areaListTreeApi(data?: any, config?: AxiosRequestConfig) {
  return http.post<AreaListTree[]>(API.AREA_LIST_TREE, data, config)
}
      

/**
 * 地区删除接口 area:del
 */
export function areaDelApi(data?: any, config?: AxiosRequestConfig) {
  return http.post(API.AREA_DEL, data, config)
}
      

/**
 * 获取城市区域列表接口(树结构高德)
 */
export function areaAmapListTreeApi(data?: any, config?: AxiosRequestConfig) {
  return http.post<AreaAmapListTree[]>(API.AREA_AMAP_LIST_TREE, data, config)
}
      