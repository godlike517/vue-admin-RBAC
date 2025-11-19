
export interface OrderList {
  /**
 * 订单id
 */
orderId: string
/**
 * 项目id
 */
projectId: string
/**
 * 项目名称
 */
name: string
/**
 * 订单状态待接单=10 ，待服务=20 ，服务中=30 ，待验收=40 ，已完成=50 ，已取消=60 
 */
status: number
/**
 * 商家id
 */
businessId: string
/**
 * 商家名称
 */
businessName: string
/**
 * 商家头像
 */
businessHeadUrl: string
/**
 * 商家门店id
 */
businessShopId: string
/**
 * 商家门店名称
 */
businessShopName: string
/**
 * 小工id
 */
workerId: string
/**
 * 小工名称
 */
workerName: string
/**
 * 小工手机号
 */
workerMobile: string
/**
 * 小工头像
 */
workerHeadUrl: string
/**
 * 服务开始-开始时间
 */
serviceStartTime: string
/**
 * 服务开始-省id
 */
serviceStartProvinceId: string
/**
 * 服务开始-省名称
 */
serviceStartProvinceName: string
/**
 * 服务开始-市id
 */
serviceStartCityId: string
/**
 * 服务开始-市名称
 */
serviceStartCityName: string
/**
 * 服务开始-区id
 */
serviceStartAreaId: string
/**
 * 服务开始-区名称
 */
serviceStartAreaName: string
/**
 * 服务开始-选点地址
 */
serviceStartPointAddress: string
/**
 * 服务开始-选点详细地址
 */
serviceStartPointDetailAddress: string
/**
 * 服务开始-经度
 */
serviceStartLongitude: number
/**
 * 服务开始-纬度
 */
serviceStartLatitude: number
/**
 * 服务结束-开始时间
 */
serviceEndTime: string
/**
 * 服务结束-省id
 */
serviceEndProvinceId: string
/**
 * 服务结束-省名称
 */
serviceEndProvinceName: string
/**
 * 服务结束-市id
 */
serviceEndCityId: string
/**
 * 服务结束-市名称
 */
serviceEndCityName: string
/**
 * 服务结束-区id
 */
serviceEndAreaId: string
/**
 * 服务结束-区名称
 */
serviceEndAreaName: string
/**
 * 服务结束-选点地址
 */
serviceEndPointAddress: string
/**
 * 服务结束-选点详细地址
 */
serviceEndPointDetailAddress: string
/**
 * 服务结束-经度
 */
serviceEndLongitude: number
/**
 * 服务开始-纬度
 */
serviceEndLatitude: number
/**
 * 接单方式（指派=10，抢单=20）
 */
receiveType: number
/**
 * 指派时间
 */
assignTime: string
/**
 * 接单时间
 */
receiveTime: string
/**
 * 完成时间
 */
finishTime: string
/**
 * 评价时间
 */
evaluateTime: string
/**
 * 完工说明
 */
completeRemark: string
/**
 * 验收说明
 */
checkRemark: string
/**
 * 服务单价（元）
 */
serviceUnitAmount: number
/**
 * 打赏金额（元）（打赏金额（订单）的总和）
 */
awardAmount: number
/**
 * 服务扣款（元）（负值）（服务扣款（订单）的总和）
 */
serviceDeductAmount: number
/**
 * 订单退款（负值）（订单被取消后退回的服务单价+服务扣款+打赏金额）
 */
orderRefundAmount: number
/**
 * 实际收入（元）（服务单价+打赏金额+服务扣款+订单退款）
 */
actualIncomeAmount: number
/**
 * 创建时间
 */
createDate: string
/**
 * 更新时间
 */
updateDate: string

}