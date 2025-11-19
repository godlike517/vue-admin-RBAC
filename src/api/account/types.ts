
export interface AccountList {
  /**
 * 用户id
 */
manageId: string
/**
 * 账号
 */
account: string
/**
 * 手机号
 */
mobile: string
/**
 * 头像
 */
headUrl: string
/**
 * 姓名
 */
name: string
/**
 * 邮箱
 */
email: string
/**
 * 是否启用（禁用=0，启用=1）
 */
isEnable: number
/**
 * 角色列表
 */
roleList: {
/**
 * 创建时间
 */
createDate: string
/**
 * 更新时间
 */
updateDate: string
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
 * 排序
 */
sort: number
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
}[]
/**
 * 部门列表
 */
deptList: {
/**
 * 创建时间
 */
createDate: string
/**
 * 更新时间
 */
updateDate: string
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
}[]
/**
 * 创建时间
 */
createDate: string
/**
 * 更新时间
 */
updateDate: string

}

export interface AccountInfo {
  /**
 * 用户id
 */
manageId: string
/**
 * 账号
 */
account: string
/**
 * 手机号
 */
mobile: string
/**
 * 头像
 */
headUrl: string
/**
 * 姓名
 */
name: string
/**
 * 邮箱
 */
email: string
/**
 * 是否启用（禁用=0，启用=1）
 */
isEnable: number
/**
 * 角色列表
 */
roleList: {
/**
 * 创建时间
 */
createDate: string
/**
 * 更新时间
 */
updateDate: string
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
 * 排序
 */
sort: number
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
}[]
/**
 * 部门列表
 */
deptList: {
/**
 * 创建时间
 */
createDate: string
/**
 * 更新时间
 */
updateDate: string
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
}[]
/**
 * 创建时间
 */
createDate: string
/**
 * 更新时间
 */
updateDate: string

}