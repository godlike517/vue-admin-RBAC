export type RoleSave = string

export interface RoleList {
  /**
 * 角色id
 */
roleId: string
/**
 * 角色名称
 */
name: string
/**
 * 角色标识
 */
tag: string
/**
 * 备注
 */
remark: string
/**
 * 是否为默认角色(0=否,1=是)
 */
isDefault: number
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
 * 创建时间
 */
createDate: string

}

export interface RoleInfo {
  /**
 * 角色id
 */
roleId: string
/**
 * 角色名称
 */
name: string
/**
 * 角色标识
 */
tag: string
/**
 * 备注
 */
remark: string
/**
 * 是否为默认角色(0=否,1=是)
 */
isDefault: number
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
 * 创建时间
 */
createDate: string
permissionIds: {
type: any
format: any
}[]

}