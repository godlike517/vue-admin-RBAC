import type { ElButton, ElPagination, ElTableColumn } from 'element-plus'
import type { VNode } from 'vue'

export interface TableColumnSlotDefault {
  row: Recordable
  column: TableColumn
  $index: number
}

export interface TableColumnSlotHeader {
  column: TableColumn
  $index: number
}

export type TableAction = Omit<InstanceType<typeof ElButton>['$props'], 'onClick'> & {
  name: string
  if?: (scope: TableColumnSlotDefault) => boolean
  onClick?: (scope: TableColumnSlotDefault) => void
}

export type TableColumn = InstanceType<typeof ElTableColumn>['$props'] & {
  field?: string
  if?: (column: TableColumn, index: number) => boolean
  buttonList?: TableAction[]
  actions?: TableAction[]
  slots?: {
    default?: (scope: TableColumnSlotDefault) => VNode
    header?: (scope: TableColumnSlotHeader) => VNode
  }
}

export type Pagination = InstanceType<typeof ElPagination>['$props'] & {
  'onUpdate:currentPage'?: ((val: number) => any) | undefined
  'onUpdate:pageSize'?: ((val: number) => any) | undefined
  'onSizeChange'?: ((val: number) => any) | undefined
  'onCurrentChange'?: ((val: number) => any) | undefined
  'onPrevClick'?: ((val: number) => any) | undefined
  'onNextClick'?: ((val: number) => any) | undefined
}
