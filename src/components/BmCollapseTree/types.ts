import type { CheckboxValueType } from 'element-plus'

export interface Configs {
  label?: string
  value?: string
  children?: string
}

export type ModelValue = string[]

export type CheckboxChange = (value: CheckboxValueType, item: Recordable) => void
