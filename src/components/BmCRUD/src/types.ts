import type { Components, FormSchema } from '~/components/BmForm'
import type { TableColumn } from '~/components/BmTable'

export interface FieldSchema {
  field: string
  label?: string
  search?: boolean | Omit<FormSchema, 'label' | 'field'>
  column?: boolean | Omit<TableColumn, 'label' | 'field'>
  schema?: boolean | Components
}
