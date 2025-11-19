
export interface ServiceCategoryList {
  /**
 * 服务品类id
 */
categoryId: string
/**
 * 服务品类名称
 */
categoryName: string
/**
 * 父级id
 */
parentId: string
/**
 * 排序值
 */
sort: number
/**
 * 是否启用（禁用=0，启用=1）
 */
isEnable: number
/**
 * 子项
 */
childList: ServiceCategoryList[]

}