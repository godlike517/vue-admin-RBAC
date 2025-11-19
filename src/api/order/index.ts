
import type { AxiosRequestConfig } from 'axios'
import { OrderList } from './types'
    export * from './types'
import { http } from '~/utils/http'

export enum API {
  ORDER_LIST = '/admin/order/list'
}

/**
 * 订单列表接口 order:list
 */
export function orderListApi(data?: any, config?: AxiosRequestConfig) {
  return http.post<DataList<OrderList>>(API.ORDER_LIST, data, config)
}
      