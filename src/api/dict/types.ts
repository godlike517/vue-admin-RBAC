
export interface DictItemList {
  /**
 * 字典id
 */
dictItemId: string
/**
 * 字典分类表id
 */
dictCategoryId: string
/**
 * 标签
 */
label: string
/**
 * 值
 */
value: string
/**
 * 备注
 */
remark: string
/**
 * 排序 从小到大
 */
sort: number
/**
 * 分类类型
 */
dictCategoryType: string
/**
 * 是否删除（0=否，1=是）
 */
isDelete: number
/**
 * 创建时间
 */
createDate: string
/**
 * 更新时间
 */
updateDate: string

}
export type DictInfo = Record<string, {
/**
 * 字典
 */
dictItem: Record<string, {
/**
 * 字典id
 */
dictItemId: string
/**
 * 字典分类表id
 */
dictCategoryId: string
/**
 * 标签
 */
label: string
/**
 * 值
 */
value: string
/**
 * 备注
 */
remark: string
/**
 * 排序 从小到大
 */
sort: number
/**
 * 分类类型
 */
dictCategoryType: string
/**
 * 是否删除（0=否，1=是）
 */
isDelete: number
/**
 * 创建时间
 */
createDate: string
/**
 * 更新时间
 */
updateDate: string

}>
/**
 * 字典分类名称
 */
cateName: string
/**
 * 字典分类类型
 */
cateType: string

}>

export interface DictCategoryList {
  /**
 * 字典分类id
 */
dictCategoryId: string
/**
 * 分类名称
 */
name: string
/**
 * 分类类型
 */
type: string
/**
 * 备注
 */
remark: string
/**
 * 排序 从小到大
 */
sort: number
/**
 * 是否删除（0=否，1=是）
 */
isDelete: number
/**
 * 创建时间
 */
createDate: string
/**
 * 更新时间
 */
updateDate: string

}