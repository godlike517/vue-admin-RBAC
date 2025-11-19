import type { UseFileDialogOptions } from '@vueuse/core'
import { useFileDialog } from '@vueuse/core'
import type { AxiosRequestConfig } from 'axios'
import dayjs from 'dayjs'
import { eachTree, isString, pick, uniqueId } from 'xe-utils'

import { areaAmapListTreeApi } from '~/api/area'
import { uploadApi } from '~/api/common'
import { useLsStorage } from '~/hooks/useLsStorage'

import * as regex from '~/regex'
import { useAppStore } from '~/store/app'
import { usePermissionStore } from '~/store/permission'

/**
 * 定义正则对应提示
 */

type ErrorMessage = 'required' | 'mobile' | 'name' | 'realName' | 'password' | 'email' | 'zipCode' | 'number' | 'chinese' | 'idCard' | 'numberEn' | 'creditCode'

export const ERROR_MESSAGE: Record<ErrorMessage, [RegExp, string]> = {
  required: [regex.REGEX_REQUIRED, '该项为必填项'],
  mobile: [regex.REGEX_MOBILE, '手机号格式不正确'],
  name: [regex.REGEX_NAME, '需同时含有字母和数字，长度在6-18之间'],
  realName: [regex.REGEX_NAME, '需同时含有字母和数字，长度在6-18之间'],
  password: [regex.REGEX_PASSWORD, '需同时含有字母大小写和数字，长度在6-18之间'],
  email: [regex.REGEX_EMAIL, '邮箱格式不正确'],
  zipCode: [regex.REGEX_ZIP_CODE, '邮编格式不正确'],
  number: [regex.REGEX_NUMBER, '只能输入数字'],
  chinese: [regex.REGEX_CHINESE, '只能输入中文'],
  idCard: [regex.REGEX_ID_CARD, '身份证格式不正确'],
  numberEn: [regex.REGEX_NUMBER_EN, '只能输入数字、字母'],
  creditCode: [regex.REGEX_CREDIT_CODE, '统一社会信用代码格式不正确'],
}

/**
 * 获取表單规则
 * @param {string | Array} name
 * @param {string} label
 */
export function getFormRules(name: ErrorMessage | ErrorMessage[]): any[] {
  if (typeof name === 'string')
    name = [name]

  return name.map((key) => {
    if (key === 'required')
      return { required: true, message: '该项为必填项', trigger: 'blur' }

    const [pattern, message] = ERROR_MESSAGE[key] || []
    return { pattern, message, trigger: 'blur' }
  })
}

/**
 * 获取文件扩展名称
 */
export function getFilenameExtension(fileName: string): string {
  return fileName?.split('.').pop() || ''
}

/**
 * 获取日期范围列表
 */
export function getDateRangeList(start: dayjs.ConfigType, end: dayjs.ConfigType, step: number, format = 'YYYY-MM-DD HH:mm:ss'): string[] {
  const result: string[] = []

  const startTimestamp = dayjs(start).valueOf()
  const endTimestamp = dayjs(end).valueOf()

  for (let i = startTimestamp; i <= endTimestamp; i += (step * 1000))
    result.push(dayjs(i).format(format))

  return result
}

/**
 * 树遍历
 */
export function treeMap<T extends { children?: T[] }>(data: T[], callback: (item: T, index: number) => T, children: string = 'children'): any[] {
  return data.map((item, index) => {
    item = callback(item, index)

    if (item[children]?.length)
      item[children] = treeMap(item[children], callback)

    return item
  })
}

/**
 * 获取缓存省市区
 */
export async function getAreaCache(useCache = true) {
  const AREA_CACHE_KEY = 'area_cache'

  const { set, get } = useLsStorage()

  // 优先使用缓存
  if (useCache) {
    const value = get(AREA_CACHE_KEY)
    if (value)
      return value
  }

  const { data } = await areaAmapListTreeApi({ level: 3 })

  set(AREA_CACHE_KEY, data)

  return data
}

/**
 * 获取uuid
 */
export function getUuid(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0
    const v = c === 'x' ? r : (r & 0x3) | 0x8
    return v.toString(16)
  })
}

/**
 * 回车事件
 */
export function keyEnter(evt: KeyboardEvent, callback) {
  if (evt.key !== 'Enter')
    return

  callback()
}

/**
 * 获取字典项
 */
export function getDictItem(key: string, isDelete = true) {
  const appStore = useAppStore()

  const data = appStore.dict[key]?.dictItem ?? {}

  if (!isDelete) {
    return pick(data, (item) => {
      return item.isDelete === '0'
    })
  }

  return data
}

/**
 * 上传文件
 */
const uid = `${Date.now()}${uniqueId()}`
export async function uploadFile(file: File, data?: Recordable): Promise<string> {
  const type = getFilenameExtension(file.name)

  const FD = new FormData()

  if (data) {
    Object.keys(data).forEach((key) => {
      FD.append(key, data[key])
    })
  }
  else {
    FD.append('title', `${uid}.${type}`)
    FD.append('name', file.name)
  }

  FD.append('file', file)

  const res = await uploadApi(FD)

  return res.data.url
}

/**
 * 选择文件
 */
export function chooseFile(options: UseFileDialogOptions, callback?: (fileList: File[] | File) => void): Promise<File[] | File> {
  options = {
    reset: true,
    multiple: false,
    ...options,
  }

  const { open, onChange } = useFileDialog()

  open(options)

  const acceptList = options.accept?.replaceAll(' ', '').split(',')

  return new Promise((resolve) => {
    onChange((fileList) => {
      if (!fileList)
        return

      const files = Array.from(fileList).filter(file => acceptList?.includes(`.${getFilenameExtension(file.name)}`))

      // 多选
      if (options.multiple) {
        callback?.(files)
        resolve(files)
      }

      // 单选
      else {
        callback?.(files[0])
        resolve(files[0])
      }
    })
  })
}

/**
 * 手机脱敏
 */
export function phoneDesensitization(val: string): string {
  return val.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2')
}

/**
 * 生成n位数字字母组合的随机密码
 */
export function generatePassword(length?: number): string {
  if (!length)
    length = Math.floor(Math.random() * (16 - 8 + 1)) + 8

  // 定义一个空数组保存我们的密码
  const passArrItem: string[] = []

  // 定义获取密码成员的方法
  const getNumber = () => String(Math.floor(Math.random() * 10))// 0~9的数字
  const getUpLetter = () => String.fromCharCode(Math.floor(Math.random() * 26) + 65) // A-Z
  const getLowLetter = () => String.fromCharCode(Math.floor(Math.random() * 26) + 97) // a-z

  // 将获取成员的方法保存在一个数组中方便用后面生成的随机index取用
  const passMethodArr = [getNumber, getUpLetter, getLowLetter]

  // 随机index
  const getIndex = () => Math.floor(Math.random() * 3)

  // 从0-9，a-z，A-Z中随机获取一项
  const getPassItem = () => passMethodArr[getIndex()]()

  // 不多解释
  Array(length - 3).fill('').forEach(() => {
    passArrItem.push(getPassItem())
  })

  const confirmItem = [getNumber(), getUpLetter(), getLowLetter()]

  // 加上我们确认的三项，从而使生成的密码，大写字母、小写字母和数字至少各包含一个
  passArrItem.push(...confirmItem)

  // 转为字符串返回
  return passArrItem.join('')
}

/**
 * 复制文本
 */
export function copyText(text: string, callback: (is: boolean) => void) {
  let is = true

  return new Promise((resolve, reject) => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(text)
        .then(() => {
          is = true
          resolve(is)
        })
        .catch(() => {
          is = false
          reject(is)
        })
    }
    else {
      const textarea = document.createElement('textarea')

      document.body.appendChild(textarea)

      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'

      textarea.value = text

      textarea.select()

      if (document.execCommand('copy', true)) {
        is = true
        resolve(is)
      }
      else {
        is = false
        reject(is)
      }

      document.body.removeChild(textarea)
    }

    callback && callback(is)
  })
}

/**
 * 权限判断
 */
export function hasPermissionMod(field: string | string[], mode: 'and' | 'or' = 'or') {
  const { permissionModList } = storeToRefs(usePermissionStore())

  if (isString(field))
    return permissionModList.value.includes(field)

  if (mode === 'or')
    return permissionModList.value.some(item => field.includes(item))
  else
    return permissionModList.value.every(item => field.includes(item))
}

/**
 * 图片链接格式化
 */
export function formatImgUrl(url: string, isFirst = false) {
  const list = url.split(',')

  if (isFirst)
    return list[0]

  return list
}

// 省市区name转code
export async function areaNameToCode(areaName: string, type: string) {
  const options = await getAreaCache()

  if (type === 'province')
    return options.find(item => item.areaName === areaName)?.areaId
  if (type === 'city') {
    const mergedChildren = options.reduce((acc, item) => { return acc.concat(item.children) }, [])
    return mergedChildren.find(item => item.areaName === areaName)?.areaId
  }
}
