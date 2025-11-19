
export interface InsuranceBillList {
  /**
 * 保险账单id
 */
insuranceBillId: string
/**
 * 师傅id
 */
workerId: string
/**
 * 师傅名称
 */
workerName: string
/**
 * 师傅手机号
 */
workerMobile: string
/**
 * 项目id
 */
projectId: string
/**
 * 项目名称
 */
projectName: string
/**
 * 交易类型（10=保险支出,20=保险回款）
 */
type: number
/**
 * 交易金额（支付的为负值|退款的为正值）
 */
changeAmount: any
/**
 * 订单id
 */
orderId: string
/**
 * 创建时间
 */
createDate: string
/**
 * 更新时间
 */
updateDate: string

}