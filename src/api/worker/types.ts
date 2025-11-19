
export interface WorkerList {
  /**
 * 师傅id
 */
workerId: string
/**
 * 姓名
 */
name: string
/**
 * 身份证号
 */
idCard: string
/**
 * 授权id
 */
authFlowId: string
/**
 * 授权失效时间
 */
authExpireTime: string
/**
 * 合同签署状态未签署=10 ，已签署=20 ，签署失败=30 ，已过期=40 
 */
signFlowStatus: number
/**
 * 合同编号
 */
signFlowId: string
/**
 * 手机号
 */
mobile: string
/**
 * 头像
 */
headUrl: string
/**
 * 健康证明
 */
healthCertificateUrl: string
/**
 * 性别未设置=0 ，男=10 ，女=20 
 */
sex: number
/**
 * 余额
 */
balance: number
/**
 * 是否启用（禁用=0，启用=1）
 */
isEnable: number
/**
 * 过期时间
 */
expireDate: string
/**
 * 是否实名（未实名=0，已实名=1）
 */
isReal: number
/**
 * 创建时间
 */
createDate: string
/**
 * 更新时间
 */
updateDate: string

}

export interface WorkerInfo {
  /**
 * 师傅id
 */
workerId: string
/**
 * 姓名
 */
name: string
/**
 * 身份证号
 */
idCard: string
/**
 * 授权id
 */
authFlowId: string
/**
 * 授权失效时间
 */
authExpireTime: string
/**
 * 合同签署状态未签署=10 ，已签署=20 ，签署失败=30 ，已过期=40 
 */
signFlowStatus: number
/**
 * 合同编号
 */
signFlowId: string
/**
 * 手机号
 */
mobile: string
/**
 * 头像
 */
headUrl: string
/**
 * 健康证明
 */
healthCertificateUrl: string
/**
 * 性别未设置=0 ，男=10 ，女=20 
 */
sex: number
/**
 * 余额
 */
balance: number
/**
 * 是否启用（禁用=0，启用=1）
 */
isEnable: number
/**
 * 过期时间
 */
expireDate: string
/**
 * 是否实名（未实名=0，已实名=1）
 */
isReal: number
/**
 * 创建时间
 */
createDate: string
/**
 * 更新时间
 */
updateDate: string
/**
 * 接单总量
 */
orderCount: number
/**
 * 服务总额
 */
serviceAmount: number
/**
 * 客单价
 */
unitAmount: number
/**
 * 服务总时长
 */
serviceTimeCount: number

}

export interface WorkerEvaluateList {
  /**
 * 订单评价id
 */
orderEvaluateId: string
/**
 * 项目id
 */
projectId: string
/**
 * 项目名称
 */
projectName: string
/**
 * 订单id
 */
orderId: string
/**
 * 商家id
 */
businessId: string
/**
 * 商家名称
 */
businessName: string
/**
 * 商家门店id
 */
businessShopId: string
/**
 * 商家门店名称
 */
businessShopName: string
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
 * 评价内容
 */
content: string
/**
 * 创建人id
 */
createId: string
/**
 * 创建人姓名
 */
createName: string
/**
 * 创建人手机号
 */
createMobile: string
/**
 * 创建人头像
 */
createHeadUrl: string
/**
 * 创建时间
 */
createDate: string
/**
 * 更新时间
 */
updateDate: string
/**
 * 订单评价标签列表
 */
orderEvaluateLabelList: {
/**
 * 创建时间
 */
createDate: string
/**
 * 更新时间
 */
updateDate: string
/**
 * 订单评价标签表
 */
orderEvaluateLabelId: string
/**
 * 订单评价id
 */
orderEvaluateId: string
/**
 * 标签id
 */
businessLabelId: string
/**
 * 标签名称
 */
businessLabelName: string
}[]

}
export type WorkerContractShow = string

export interface WorkerBillList {
  /**
 * 师傅id
 */
workerId: string
/**
 * 师傅账单id
 */
workerBillId: string
/**
 * 师傅名称
 */
workerName: string
/**
 * 师傅手机号
 */
workerMobile: string
/**
 * 标题
 */
title: string
/**
 * 交易类型（10=收入，20=提现）
 */
type: number
/**
 * 交易金额（支付的为负值|退款的为正值）
 */
changeAmount: any
/**
 * 退款状态 10=未退款 20=已全额退款 30=已部分退款
 */
refundStatus: number
/**
 * 已退款金额（正数）
 */
refundAmount: any
/**
 * 余额
 */
balanceAmount: any
/**
 * 备注
 */
remark: string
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
/**
 * 支付方式（10=余额支付）
 */
payMethod: number

}