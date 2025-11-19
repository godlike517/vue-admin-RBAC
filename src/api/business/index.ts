
import type { AxiosRequestConfig } from 'axios'
import { BusinessShopStatistic, BusinessShopList, BusinessSave, BusinessPermissionListAll, BusinessPermissionInfo, BusinessList, BusinessInfo, BusinessBillList, BusinessAccountList, BusinessAccountInfo, BusinessAccountBindList } from './types'
    export * from './types'
import { http } from '~/utils/http'

export enum API {
  BUSINESS_SHOP_STATISTIC = '/admin/business/shop/statistic',
  BUSINESS_SHOP_LIST = '/admin/business/shop/list',
  BUSINESS_SAVE = '/admin/business/save',
  BUSINESS_PERMISSION_SAVE = '/admin/business/permission/save',
  BUSINESS_PERMISSION_LIST_ALL = '/admin/business/permission/list/all',
  BUSINESS_PERMISSION_INFO = '/admin/business/permission/info',
  BUSINESS_PERMISSION_DEL = '/admin/business/permission/del',
  BUSINESS_LIST = '/admin/business/list',
  BUSINESS_INFO = '/admin/business/info',
  BUSINESS_ENABLE = '/admin/business/enable',
  BUSINESS_BILL_LIST = '/admin/business/bill/list',
  BUSINESS_ACCOUNT_SAVE = '/admin/business/account/save',
  BUSINESS_ACCOUNT_RESET_PASSWORD = '/admin/business/account/reset/password',
  BUSINESS_ACCOUNT_LIST = '/admin/business/account/list',
  BUSINESS_ACCOUNT_INFO = '/admin/business/account/info',
  BUSINESS_ACCOUNT_ENABLE = '/admin/business/account/enable',
  BUSINESS_ACCOUNT_BIND = '/admin/business/account/bind',
  BUSINESS_ACCOUNT_BIND_LIST = '/admin/business/account/bind/list'
}

/**
 * 店铺信息统计接口 business:shop:statistic
 */
export function businessShopStatisticApi(data?: any, config?: AxiosRequestConfig) {
  return http.post<BusinessShopStatistic>(API.BUSINESS_SHOP_STATISTIC, data, config)
}
      

/**
 * 店铺列表接口 business:shop:list
 */
export function businessShopListApi(data?: any, config?: AxiosRequestConfig) {
  return http.post<DataList<BusinessShopList>>(API.BUSINESS_SHOP_LIST, data, config)
}
      

/**
 * 商家新增/修改接口 business:save
 */
export function businessSaveApi(data?: any, config?: AxiosRequestConfig) {
  return http.post<BusinessSave>(API.BUSINESS_SAVE, data, config)
}
      

/**
 * 新增、修改权限接口 business:permission:save
 */
export function businessPermissionSaveApi(data?: any, config?: AxiosRequestConfig) {
  return http.post(API.BUSINESS_PERMISSION_SAVE, data, config)
}
      

/**
 * 权限列表接口（所有） business:permission:list:all
 */
export function businessPermissionListAllApi(data?: any, config?: AxiosRequestConfig) {
  return http.post<BusinessPermissionListAll[]>(API.BUSINESS_PERMISSION_LIST_ALL, data, config)
}
      

/**
 * 权限详情接口 business:permission:info
 */
export function businessPermissionInfoApi(data?: any, config?: AxiosRequestConfig) {
  return http.post<BusinessPermissionInfo>(API.BUSINESS_PERMISSION_INFO, data, config)
}
      

/**
 * 删除权限接口（同步会删除所有子集） business:permission:del
 */
export function businessPermissionDelApi(data?: any, config?: AxiosRequestConfig) {
  return http.post(API.BUSINESS_PERMISSION_DEL, data, config)
}
      

/**
 * 商家列表接口 business:list
 */
export function businessListApi(data?: any, config?: AxiosRequestConfig) {
  return http.post<DataList<BusinessList>>(API.BUSINESS_LIST, data, config)
}
      

/**
 * 商家详情接⼝ business:info
 */
export function businessInfoApi(data?: any, config?: AxiosRequestConfig) {
  return http.post<BusinessInfo>(API.BUSINESS_INFO, data, config)
}
      

/**
 * 商家启用/禁用接⼝ business:enable
 */
export function businessEnableApi(data?: any, config?: AxiosRequestConfig) {
  return http.post(API.BUSINESS_ENABLE, data, config)
}
      

/**
 * 商家账单列表接口 business:bill:list
 */
export function businessBillListApi(data?: any, config?: AxiosRequestConfig) {
  return http.post<DataList<BusinessBillList>>(API.BUSINESS_BILL_LIST, data, config)
}
      

/**
 * 商家账号新增/修改接⼝ business:account:save
 */
export function businessAccountSaveApi(data?: any, config?: AxiosRequestConfig) {
  return http.post(API.BUSINESS_ACCOUNT_SAVE, data, config)
}
      

/**
 * 商家账号重置密码接⼝ business:account:reset:password
 */
export function businessAccountResetPasswordApi(data?: any, config?: AxiosRequestConfig) {
  return http.post(API.BUSINESS_ACCOUNT_RESET_PASSWORD, data, config)
}
      

/**
 * 商家账号列表接口 business:account:list
 */
export function businessAccountListApi(data?: any, config?: AxiosRequestConfig) {
  return http.post<DataList<BusinessAccountList>>(API.BUSINESS_ACCOUNT_LIST, data, config)
}
      

/**
 * 商家账号详情接⼝ business:account:info
 */
export function businessAccountInfoApi(data?: any, config?: AxiosRequestConfig) {
  return http.post<BusinessAccountInfo>(API.BUSINESS_ACCOUNT_INFO, data, config)
}
      

/**
 * 商家账号启用/禁用接⼝ business:account:enable
 */
export function businessAccountEnableApi(data?: any, config?: AxiosRequestConfig) {
  return http.post(API.BUSINESS_ACCOUNT_ENABLE, data, config)
}
      

/**
 * 商家账号绑定商家接口 business:account:bind
 */
export function businessAccountBindApi(data?: any, config?: AxiosRequestConfig) {
  return http.post(API.BUSINESS_ACCOUNT_BIND, data, config)
}
      

/**
 * 商家账号已绑定商家列表接口 business:account:bind:list
 */
export function businessAccountBindListApi(data?: any, config?: AxiosRequestConfig) {
  return http.post<DataList<BusinessAccountBindList>>(API.BUSINESS_ACCOUNT_BIND_LIST, data, config)
}
      