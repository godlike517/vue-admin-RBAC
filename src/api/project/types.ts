
export interface ProjectLogList {
  /**
 * 项目日志id
 */
projectLogId: string
/**
 * 项目id
 */
projectId: string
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
 * 日志类型发布项目=10 ，关闭项目=20 ，项目完成=30 ，小工接单=40 ，结束合作=50 ，小工拒接=60 ，小工取消项目=70 ，开始服务=80 ，结束服务=90 ，验收订单=100 ，指定小工=110 
 */
type: number
/**
 * 日志详情
 */
detail: string
/**
 * 创建人类型（系统=0，运营=10，商家=20，小工=30）
 */
createType: number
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

}

export interface ProjectList {
  /**
 * 项目id
 */
projectId: string
/**
 * 项目名称
 */
name: string
/**
 * 状态进行中=10 ，已完成=20 ，已关闭=30 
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
 * 商家门店区域id
 */
businessShopAreaId: string
/**
 * 商家门店区域名称
 */
businessShopAreaName: string
/**
 * 商家门店id
 */
businessShopId: string
/**
 * 商家门店名称
 */
businessShopName: string
/**
 * 省名称
 */
provinceName: string
/**
 * 市名称
 */
cityName: string
/**
 * 区名称
 */
areaName: string
/**
 * 详细地址
 */
address: string
/**
 * 选点地址
 */
pointAddress: string
/**
 * 选点详细地址
 */
pointDetailAddress: string
/**
 * 经度
 */
longitude: number
/**
 * 纬度
 */
latitude: number
/**
 * 服务品类一级id
 */
serviceCategoryOneId: string
/**
 * 服务品类一级名称
 */
serviceCategoryOneName: string
/**
 * 服务品类二级id
 */
serviceCategoryTwoId: string
/**
 * 服务品类二级名称
 */
serviceCategoryTwoName: string
/**
 * 要求服务时间（开始）
 */
requireServiceStartTime: string
/**
 * 要求服务时间（结束）
 */
requireServiceEndTime: string
/**
 * 项目描述
 */
description: string
/**
 * 项目图
 */
imgUrl: string
/**
 * 可见范围门店范围可见=10 ，区域范围可见=20 ，全集团可见=30 ，全平台可见=40 
 */
scope: number
/**
 * 所需人数
 */
peopleCount: number
/**
 * 服务单价（元）
 */
serviceUnitAmount: number
/**
 * 项目金额（元）（服务单价*所需人数）
 */
serviceTotalAmount: number
/**
 * 打赏总额（元）（打赏金额（订单）的总和）
 */
awardTotalAmount: number
/**
 * 服务总扣款（元）（负值）（服务扣款（订单）的总和）
 */
serviceDeductTotalAmount: number
/**
 * 项目退款（元）（负值）（服务单价*（所需人数-实际人数））
 */
refundAmount: number
/**
 * 实际消费（元）（项目金额+项目退款+打赏金额+服务总扣款）
 */
actualExpendAmount: number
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
 * 创建人角色id
 */
createRoleId: string
/**
 * 创建人角色名称
 */
createRoleName: string
/**
 * 接单人数
 */
receiveOrderCount: number
/**
 * 创建时间
 */
createDate: string
/**
 * 更新时间
 */
updateDate: string

}

export interface ProjectInfo {
  /**
 * 项目id
 */
projectId: string
/**
 * 项目名称
 */
name: string
/**
 * 状态进行中=10 ，已完成=20 ，已关闭=30 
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
 * 商家门店区域id
 */
businessShopAreaId: string
/**
 * 商家门店区域名称
 */
businessShopAreaName: string
/**
 * 商家门店id
 */
businessShopId: string
/**
 * 商家门店名称
 */
businessShopName: string
/**
 * 省名称
 */
provinceName: string
/**
 * 市名称
 */
cityName: string
/**
 * 区名称
 */
areaName: string
/**
 * 详细地址
 */
address: string
/**
 * 选点地址
 */
pointAddress: string
/**
 * 选点详细地址
 */
pointDetailAddress: string
/**
 * 经度
 */
longitude: number
/**
 * 纬度
 */
latitude: number
/**
 * 服务品类一级id
 */
serviceCategoryOneId: string
/**
 * 服务品类一级名称
 */
serviceCategoryOneName: string
/**
 * 服务品类二级id
 */
serviceCategoryTwoId: string
/**
 * 服务品类二级名称
 */
serviceCategoryTwoName: string
/**
 * 要求服务时间（开始）
 */
requireServiceStartTime: string
/**
 * 要求服务时间（结束）
 */
requireServiceEndTime: string
/**
 * 项目描述
 */
description: string
/**
 * 项目图
 */
imgUrl: string
/**
 * 可见范围门店范围可见=10 ，区域范围可见=20 ，全集团可见=30 ，全平台可见=40 
 */
scope: number
/**
 * 所需人数
 */
peopleCount: number
/**
 * 服务单价（元）
 */
serviceUnitAmount: number
/**
 * 项目金额（元）（服务单价*所需人数）
 */
serviceTotalAmount: number
/**
 * 打赏总额（元）（打赏金额（订单）的总和）
 */
awardTotalAmount: number
/**
 * 服务总扣款（元）（负值）（服务扣款（订单）的总和）
 */
serviceDeductTotalAmount: number
/**
 * 项目退款（元）（负值）（服务单价*（所需人数-实际人数））
 */
refundAmount: number
/**
 * 实际消费（元）（项目金额+项目退款+打赏金额+服务总扣款）
 */
actualExpendAmount: number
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
 * 创建人角色id
 */
createRoleId: string
/**
 * 创建人角色名称
 */
createRoleName: string
/**
 * 接单人数
 */
receiveOrderCount: number
/**
 * 创建时间
 */
createDate: string
/**
 * 更新时间
 */
updateDate: string

}