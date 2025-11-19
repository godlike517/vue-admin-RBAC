
export interface PermissionListAll {
  /**
 * permissionId
 */
permissionId: string
/**
 * 父级id
 */
parentId: string
/**
 * 权限类型10=菜单权限 ，20=按钮权限 
 */
type: number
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
 * 子集
 */
children: PermissionListAll[]

}

export interface PermissionInfo {
  /**
 * permissionId
 */
permissionId: string
/**
 * 父级id
 */
parentId: string
/**
 * 权限类型10=菜单权限 ，20=按钮权限 
 */
type: number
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

}