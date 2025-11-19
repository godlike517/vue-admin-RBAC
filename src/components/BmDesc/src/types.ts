import type { ElDescriptionsItem } from 'element-plus'

export type DescSchema = InstanceType<typeof ElDescriptionsItem>['$props'] & {
  field: string
  if?: (scope: DescSchema) => boolean
  value?: (scope: DescSchema) => string | number
}
