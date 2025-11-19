
import type { AxiosRequestConfig } from 'axios'
import { WorkerList, WorkerInfo, WorkerEvaluateList, WorkerContractShow, WorkerBillList } from './types'
    export * from './types'
import { http } from '~/utils/http'

export enum API {
  WORKER_LIST = '/admin/worker/list',
  WORKER_INFO = '/admin/worker/info',
  WORKER_EVALUATE_LIST = '/admin/worker/evaluate/list',
  WORKER_ENABLE = '/admin/worker/enable',
  WORKER_CONTRACT_SHOW = '/admin/worker/contract/show',
  WORKER_BILL_LIST = '/admin/worker/bill/list'
}

/**
 * 师傅列表接口 worker:list
 */
export function workerListApi(data?: any, config?: AxiosRequestConfig) {
  return http.post<DataList<WorkerList>>(API.WORKER_LIST, data, config)
}
      

/**
 * 师傅详情接口 worker:info
 */
export function workerInfoApi(data?: any, config?: AxiosRequestConfig) {
  return http.post<WorkerInfo>(API.WORKER_INFO, data, config)
}
      

/**
 * 小工评价列表接口  worker:evaluate:list
 */
export function workerEvaluateListApi(data?: any, config?: AxiosRequestConfig) {
  return http.post<DataList<WorkerEvaluateList>>(API.WORKER_EVALUATE_LIST, data, config)
}
      

/**
 * 师傅启用/禁用接⼝ worker:enable
 */
export function workerEnableApi(data?: any, config?: AxiosRequestConfig) {
  return http.post(API.WORKER_ENABLE, data, config)
}
      

/**
 * 师傅合同查看接口 worker:contract:show
 */
export function workerContractShowApi(data?: any, config?: AxiosRequestConfig) {
  return http.post<WorkerContractShow>(API.WORKER_CONTRACT_SHOW, data, config)
}
      

/**
 * 小工账单明细接口 worker:bill:list
 */
export function workerBillListApi(data?: any, config?: AxiosRequestConfig) {
  return http.post<DataList<WorkerBillList>>(API.WORKER_BILL_LIST, data, config)
}
      