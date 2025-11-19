import type { ButtonInstance, CascaderInstance, CheckboxInstance, ColInstance, ElDatePicker, ElSelect, ElTree, ElTreeSelect, FormInstance, FormItemInstance, InputInstance, InputNumberInstance, RadioInstance, RowInstance, SwitchInstance } from 'element-plus'
import type { Component, Slots, VNode } from 'vue'

export type RowProps = RowInstance['$props']
export type ColProps = ColInstance['$props']
export type FormProps = FormInstance['$props']
export type FormItemProps = FormItemInstance['$props'] & { slots?: Slots }

export type ModelModifiers = 'trim' | 'uppercase' | 'lowercase' | 'number'

export type ComponentProps = {
  modelModifiers?: ModelModifiers[]
  slots?: Slots
}
| Recordable

export interface Input {
  component: 'Input'
  componentProps: ComponentProps & InputInstance['$props']
  & {
    onKeyup?: (evt: KeyboardEvent) => void
  }
}

export interface InputNumber {
  component: 'InputNumber'
  componentProps: ComponentProps & InputNumberInstance['$props']
}

export interface Select {
  component: 'Select'
  componentProps: ComponentProps & InstanceType<typeof ElSelect>['$props'] & {
    options?: any[]
    props?: {
      label?: string | number
      value?: string | number
    }
    remoteMethod?: (value: string, resolve: (list: any[]) => void) => void
  }
}

export interface DatePicker {
  component: 'DatePicker'
  componentProps: ComponentProps & InstanceType<typeof ElDatePicker>['$props']
  & {
    onChange?: (val: any) => void
    onBlur?: (e: FocusEvent) => void
    onFocus?: (e: FocusEvent) => void
    onCalendarChange?: (val: [Date, null | Date]) => void
    onPanelChange?: (date: Date | [Date, Date], mode: 'month' | 'year', view?: string) => void
    onVisibleChange?: (visibility: boolean) => void
  }
}

export interface Cascader {
  component: 'Cascader'
  componentProps: ComponentProps & CascaderInstance['$props']
}

export interface Radio {
  component: 'Radio'
  componentProps: ComponentProps & RadioInstance['$props'] & {
    options?: any[]
    props?: {
      label?: string
      value?: string
    }
    type?: 'button'
  }
}

export interface Checkbox {
  component: 'Checkbox'
  componentProps: ComponentProps & CheckboxInstance['$props']
}

export interface Tree {
  component: 'Tree'
  componentProps: ComponentProps & InstanceType<typeof ElTree>['$props']
}

export interface TreeSelect {
  component: 'TreeSelect'
  componentProps: ComponentProps & InstanceType<typeof ElTreeSelect>['$props']
}

export interface Button {
  component: 'Button'
  componentProps: ComponentProps & ButtonInstance['$props'] & { name?: string }
}

export interface Switch {
  component: 'Switch'
  componentProps: ComponentProps & SwitchInstance['$props']
}

export type Components = Partial<Input | InputNumber | Select | DatePicker | Cascader | Radio | Checkbox | Tree | TreeSelect | Button | Switch>
  | {
    component: ((item: FormSchema) => VNode) | Component
    componentProps?: any
  }

export type FormSchema = {
  if?: (column: FormSchema, index: number) => boolean
  field?: string
  label?: string
  colProps?: ColProps
  formItemProps?: FormItemProps | Recordable
} & Components
