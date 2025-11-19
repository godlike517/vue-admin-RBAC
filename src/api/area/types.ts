export type AreaSave = string

export interface AreaList {
  /**
 * 父级ID
 */
areaId: string
/**
 * 父级ID
 */
parentId: string
/**
 * 区域名称
 */
areaName: string
/**
 * 排序
 */
sort: string
/**
 * 子区域
 */
children: AreaList[]

}

export interface AreaListTree {
  /**
 * 父级ID
 */
areaId: string
/**
 * 父级ID
 */
parentId: string
/**
 * 区域名称
 */
areaName: string
/**
 * 排序
 */
sort: string
/**
 * 子区域
 */
children: AreaListTree[]

}

export interface AreaAmapListTree {
  /**
 * 区域ID
 */
areaId: string
/**
 * 区域首字母拼音
 */
letter: string
/**
 * 区域名称
 */
areaName: string
/**
 * 子区域
 */
children: AreaAmapListTree[]

}