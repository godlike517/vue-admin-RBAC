
import type { AxiosRequestConfig } from 'axios'
import { InsuranceBillList } from './types'
    export * from './types'
import { http } from '~/utils/http'

export enum API {
  INSURANCE_BILL_LIST = '/admin/insurance/bill/list'
}

/**
 * 平台明细接口 insurance:bill:list
 */
export function insuranceBillListApi(data?: any, config?: AxiosRequestConfig) {
  return http.post<DataList<InsuranceBillList>>(API.INSURANCE_BILL_LIST, data, config)
}
      