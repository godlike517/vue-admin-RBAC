
export interface BusinessShopStatistic {
  /**
 * 店铺数量
 */
businessShopCount: number
/**
 * 店铺账号数量
 */
businessAccountCount: number

}

export interface BusinessShopList {
  /**
 * 商家门店id
 */
businessShopId: string
/**
 * 商家id
 */
businessId: string
/**
 * 商家名称
 */
businessName: string
/**
 * 商家门店区域id
 */
businessShopAreaId: string
/**
 * 商家门店区域名称
 */
businessShopAreaName: string
/**
 * 商家门店名称
 */
name: string
/**
 * 地图-门店id（高德）
 */
poiId: string
/**
 * 省名称
 */
province: string
/**
 * 市名称
 */
city: string
/**
 * 区名称
 */
area: string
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
longitude: any
/**
 * 纬度
 */
latitude: any
/**
 * 门店图
 */
imgUrl: string
/**
 * 备注
 */
remark: string
/**
 * 创建时间
 */
createDate: string
/**
 * 更新时间
 */
updateDate: string
/**
 * 店长
 */
mainBusinessAccountId: string
/**
 * 店长名称
 */
mainBusinessAccountName: string
/**
 * 店铺账号数量
 */
businessAccountCount: number

}
export type BusinessSave = string

export interface BusinessPermissionListAll {
  businessPermissionId: string
/**
 * 父级id
 */
parentId: string
/**
 * 权限类型（10=菜单权限，20=按钮权限）
 */
type: number
/**
 * 是否系统菜单（0=否，1=是）
 */
isSystem: number
/**
 * 是否初始菜单（0=否，1=是）
 */
isInit: number
/**
 * 权限标题
 */
title: string
/**
 * 权限标识
 */
tag: string
/**
 * 接口标识
 */
apiTag: string
/**
 * 栏目排序
 */
sort: number
/**
 * json前端路由信息
 */
json: string
/**
 * 创建时间
 */
createDate: string
/**
 * 更新时间
 */
updateDate: string
/**
 * 子集
 */
children: BusinessPermissionListAll[]

}

export interface BusinessPermissionInfo {
  businessPermissionId: string
/**
 * 父级id
 */
parentId: string
/**
 * 权限类型（10=菜单权限，20=按钮权限）
 */
type: number
/**
 * 是否系统菜单（0=否，1=是）
 */
isSystem: number
/**
 * 是否初始菜单（0=否，1=是）
 */
isInit: number
/**
 * 权限标题
 */
title: string
/**
 * 权限标识
 */
tag: string
/**
 * 接口标识
 */
apiTag: string
/**
 * 栏目排序
 */
sort: number
/**
 * json前端路由信息
 */
json: string
/**
 * 创建时间
 */
createDate: string
/**
 * 更新时间
 */
updateDate: string

}

export interface BusinessList {
  businessId: string
/**
 * 商家名称
 */
businessName: string
/**
 * 头像url
 */
headUrl: string
/**
 * 省名称
 */
province: string
/**
 * 市名称
 */
city: string
/**
 * 区名称
 */
area: string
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
 * 商家邀请码
 */
businessInviteCode: string
/**
 * 联系人
 */
contacts: string
/**
 * 联系电话
 */
contactPhone: string
/**
 * 营业执照
 */
license: string
/**
 * 是否启用（否=0，是=1）
 */
isEnable: number
/**
 * 创建时间
 */
createDate: string
/**
 * 更新时间
 */
updateDate: string
/**
 * 充值银行账号
 */
bankAccount: string
/**
 * 收款银行名称
 */
bankName: string
/**
 * 收款户名
 */
bankUserName: string

}

export interface BusinessInfo {
  businessId: string
/**
 * 商家名称
 */
businessName: string
/**
 * 头像url
 */
headUrl: string
/**
 * 省名称
 */
province: string
/**
 * 市名称
 */
city: string
/**
 * 区名称
 */
area: string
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
 * 商家邀请码
 */
businessInviteCode: string
/**
 * 联系人
 */
contacts: string
/**
 * 联系电话
 */
contactPhone: string
/**
 * 营业执照
 */
license: string
/**
 * 是否启用（否=0，是=1）
 */
isEnable: number
/**
 * 创建时间
 */
createDate: string
/**
 * 更新时间
 */
updateDate: string
/**
 * 充值银行账号
 */
bankAccount: string
/**
 * 收款银行名称
 */
bankName: string
/**
 * 收款户名
 */
bankUserName: string
/**
 * 主账号信息
 */
mainAccount: {
/**
 * 商家账户id
 */
businessAccountId: string
/**
 * 姓名
 */
name: string
/**
 * 手机号
 */
mobile: string
/**
 * 头像
 */
headUrl: string
/**
 * 是否启用（禁用=0，启用=1）
 */
isEnable: number
/**
 * 创建时间
 */
createDate: string
/**
 * 更新时间
 */
updateDate: string
}

}

export interface BusinessBillList {
  /**
 * 商家账单id
 */
businessBillId: string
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
 * 商家门店id
 */
businessShopId: string
/**
 * 商家门店名称
 */
businessShopName: string
/**
 * 交易方式线下充值=10 ，支付项目总额=20 ，打赏金额=30 ，服务扣款=40 ，订单退款=50 ，项目部分退款=60 ，退回项目总额=70 ，线下提现=80 
 */
changeAmountType: number
/**
 * 交易金额（元）
 */
changeAmount: number
/**
 * 支付方式余额支付=10 
 */
payMethod: number
/**
 * 备注
 */
remark: string
/**
 * 创建时间
 */
createDate: string
/**
 * 创建时间
 */
updateDate: string

}

export interface BusinessAccountList {
  /**
 * 商家账户id
 */
businessAccountId: string
/**
 * 姓名
 */
name: string
/**
 * 手机号
 */
mobile: string
/**
 * 头像
 */
headUrl: string
/**
 * 是否启用（禁用=0，启用=1）
 */
isEnable: number
/**
 * 创建时间
 */
createDate: string
/**
 * 更新时间
 */
updateDate: string

}

export interface BusinessAccountInfo {
  /**
 * 商家账户id
 */
businessAccountId: string
/**
 * 姓名
 */
name: string
/**
 * 手机号
 */
mobile: string
/**
 * 头像
 */
headUrl: string
/**
 * 是否启用（禁用=0，启用=1）
 */
isEnable: number
/**
 * 创建时间
 */
createDate: string
/**
 * 更新时间
 */
updateDate: string

}

export interface BusinessAccountBindList {
  businessId: string
/**
 * 商家名称
 */
businessName: string
/**
 * 头像url
 */
headUrl: string
/**
 * 省名称
 */
province: string
/**
 * 市名称
 */
city: string
/**
 * 区名称
 */
area: string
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
 * 商家邀请码
 */
businessInviteCode: string
/**
 * 联系人
 */
contacts: string
/**
 * 联系电话
 */
contactPhone: string
/**
 * 营业执照
 */
license: string
/**
 * 是否启用（否=0，是=1）
 */
isEnable: number
/**
 * 创建时间
 */
createDate: string
/**
 * 更新时间
 */
updateDate: string
/**
 * 充值银行账号
 */
bankAccount: string
/**
 * 收款银行名称
 */
bankName: string
/**
 * 收款户名
 */
bankUserName: string
/**
 * 主账号信息
 */
mainAccount: {
/**
 * 商家账户id
 */
businessAccountId: string
/**
 * 姓名
 */
name: string
/**
 * 手机号
 */
mobile: string
/**
 * 头像
 */
headUrl: string
/**
 * 是否启用（禁用=0，启用=1）
 */
isEnable: number
/**
 * 创建时间
 */
createDate: string
/**
 * 更新时间
 */
updateDate: string
}

}