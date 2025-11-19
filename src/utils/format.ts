import Dayjs from 'dayjs'

/**
 * 格式化日期
 */
export function formatDate(date?: Dayjs.ConfigType, format = 'YYYY-MM-DD HH:mm:ss'): string {
  return Dayjs(date).format(format)
}

/**
 * 格式化日期（天）
 */
export function formatDateDay(date?: Dayjs.ConfigType): string {
  return formatDate(date, 'YYYY-MM-DD')
}

/**
 * 格式化日期（分）
 */
export function formatDateMinute(date?: Dayjs.ConfigType): string {
  return formatDate(date, 'YYYY-MM-DD HH:mm')
}

/**
 * 格式化日期（月）
 */
export function formatDateMonth(date?: Dayjs.ConfigType): string {
  return formatDate(date, 'YYYY-MM')
}

export function formatDateDiff(date?: Dayjs.ConfigType, start?: Dayjs.ConfigType, unit: Dayjs.UnitType = 'year'): number {
  return Dayjs(start).diff(date, unit)
}

/**
 * 距离时间的天数
 */
export function formatDiffDay(date?: Dayjs.ConfigType): number {
  return formatDateDiff(date, Date.now(), 'day')
}

/**
 * 距离时间的年数
 */
export function formatDiffYear(date?: Dayjs.ConfigType): number {
  return formatDateDiff(date, Date.now(), 'year')
}

/**
 * 时间格式
 * ①跨年时显示年月日时分-年月日时分；2023年12月31日 23:00 - 2024年01月31日 23:00
 * ②跨天时显示年月日时分-月日时分； 2024年01月31日 23:00 - 2月1日 23:00
 * ③同一天时显示年月日时分-时分； 2024年01月31日 21:00 - 22:00
 */
export function formatIntervalTime(startTime: Dayjs.ConfigType, endTime: Dayjs.ConfigType) {
  const start = Dayjs(startTime)
  const end = Dayjs(endTime)

  // 不是同一年
  if (!start.isSame(endTime, 'year'))
    return `${start.format('YYYY年MM月DD日 HH:mm')} - ${end.format('YYYY年MM月DD日 HH:mm')}`
  // 不是同一天
  if (!start.isSame(endTime, 'day'))
    return `${start.format('YYYY年MM月DD日 HH:mm')} - ${end.format('MM月DD日 HH:mm')}`
  // 同一天
  return `${start.format('YYYY年MM月DD日 HH:mm')} - ${end.format('HH:mm')}`
}
