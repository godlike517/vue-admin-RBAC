
export interface DeptListAll {
  /**
 * 部门id
 */
deptId: string
/**
 * 部门名称
 */
name: string
/**
 * 父级id
 */
parentId: string
/**
 * 层级
 */
level: number
/**
 * 排序
 */
sort: number
/**
 * 是否默认（0=否，1=是）
 */
isDefault: number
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
children: DeptListAll[]

}