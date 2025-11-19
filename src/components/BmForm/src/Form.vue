<script lang="tsx">
import type { PropType } from 'vue'
import { computed, defineComponent, ref } from 'vue'
import type { FormInstance, FormItemProp, FormValidateCallback, FormValidationResult } from 'element-plus'
import { ElCol, ElForm, ElFormItem, ElRow, formProps } from 'element-plus'
import { clone, get, omit, set } from 'xe-utils'
import type { ColProps, FormSchema, ModelModifiers, RowProps } from './types'
import { componentMap } from './componentMap'

// 修饰符处理函数
const MODEL_MODIFIERS_HANDLER_MAP = {
  trim: (value: any) => value?.trim(),
  number: (value: any) => {
    const n = Number.parseFloat(value)
    return Number.isNaN(n) ? value : n
  },
  uppercase: (value: any) => value?.toUpperCase(),
  lowercase: (value: any) => value?.toLowerCase(),
}

const customProps = {
  modelValue: {
    type: Object as PropType<Recordable>,
    default: () => ({}),
  },

  schema: {
    type: Array as PropType<FormSchema[]>,
    default: () => [],
  },

  layout: Boolean,

  rowProps: Object as PropType<RowProps>,

  colProps: Object as PropType<ColProps>,
}

export default defineComponent({
  name: 'BmForm',

  props: {
    ...formProps,
    ...customProps,
  },

  setup(props, { attrs, slots, expose }) {
    const scheme = computed(() => props.schema
      .filter((item, index) => typeof item?.if === 'undefined'
        ? true
        : item.if(item, index),
      ))

    function getComponentProps(item: FormSchema) {
      const comProps = clone<FormSchema['componentProps']>(item.componentProps, true)

      if (!comProps)
        return

      return comProps
    }

    // 获取多字段
    function getFieldsModel(model: any, field: string): any[] | null {
      const fields = field?.split(',')
      const values = fields.map((field) => {
        return get(model, field)
      })

      return values.filter(Boolean).length > 0 ? values : null
    }

    // 设置多字段
    function setFieldsModel(model: any, field: string, value: any) {
      const fields = field?.split(',')
      fields.forEach((field, index) => {
        set(model, field, value?.[index])
      })
    }

    function getComponent(item: FormSchema) {
      let Comp: ReturnType<typeof defineComponent> | undefined

      if (typeof item.component === 'string')
        Comp = componentMap[item.component as keyof typeof componentMap]
      else
        Comp = item.component

      if (item.field) {
        const modelModifiers = item?.componentProps?.modelModifiers ?? []

        const itemValue = computed({
          get: () => {
            if (item.field?.includes(','))
              return getFieldsModel(props.modelValue, item.field)

            return get(props.modelValue, item.field as string)
          },
          set: (value) => {
            modelModifiers.forEach((key: ModelModifiers) => {
              if (MODEL_MODIFIERS_HANDLER_MAP[key])
                value = MODEL_MODIFIERS_HANDLER_MAP[key](value)
            })

            set(props.modelValue, item.field as string, value)

            // 多个字段绑定
            if (item.field?.includes(','))
              setFieldsModel(props.modelValue, item.field, value)
          },
        })

        return (
          <Comp
            v-model={itemValue.value}
            {
            ...getComponentProps(item)
            }
          >
            {
              { ...item?.componentProps?.slots }
            }
          </Comp>
        )
      }

      return (
        <Comp {...getComponentProps(item)}>
          {
            { ...item?.componentProps?.slots }
          }
        </Comp>
      )
    }

    function getFormItem(item: FormSchema, index: number) {
      // 没有值时初始化自定义字段数据
      if (!props.modelValue[item.field as string] && item.field?.includes(','))
        set(props.modelValue, item.field, getFieldsModel(props.modelValue, item.field))

      const FormItem = () => (
        <ElFormItem
          key={item?.field ?? index}
          prop={item.field}
          label={item.label}
          {...item?.formItemProps}
        >
          {{
            default: () => slots[item.field as string]
              ? slots[item.field as string]?.(item, index)
              : getComponent(item),
            ...item?.formItemProps?.slots,
          }}
        </ElFormItem>
      )

      return props.layout
        ? (
          <ElCol
            key={item?.field ?? index}
            {...{
              ...props?.colProps,
              ...item?.colProps,
            }}
          >
            {
              FormItem()
            }
          </ElCol>
          )
        : FormItem()
    }

    const getBindValue = computed(() => (omit({ ...attrs, ...props }, Object.keys(customProps))))

    const elFormRef = ref<FormInstance>()
    const elFormExpose = {
      validate: (callback?: FormValidateCallback): FormValidationResult | undefined => elFormRef.value?.validate(callback),
      validateField: (ps?: Arrayable<FormItemProp>, callback?: FormValidateCallback): FormValidationResult | undefined => elFormRef.value?.validateField(ps, callback),
      resetFields: (ps?: Arrayable<FormItemProp>): void => {
        elFormRef.value?.resetFields(ps)

        // 重置多字段
        Object.keys(props.modelValue).forEach((field) => {
          if (field.includes(','))
            setFieldsModel(props.modelValue, field, props.modelValue[field])
        })
      },
      scrollToField: (p: FormItemProp): void => elFormRef.value?.scrollToField(p),
      clearValidate: (ps?: Arrayable<FormItemProp>): void => elFormRef.value?.clearValidate(ps),
    }

    expose({
      ...elFormExpose,
    })

    return () => (
      <ElForm
        ref={elFormRef}
        {...{
          ...unref(getBindValue),
          model: props.modelValue,
        }}
      >
        {
          () => {
            const formItemList = () => scheme.value.map(getFormItem)

            return props.layout
              ? (
                <ElRow {...props.rowProps}>
                  {
                    formItemList()
                  }
                </ElRow>
                )
              : formItemList()
          }

        }
      </ElForm>
    )
  },
})
</script>

<style scoped lang="scss">
.el-row {
  .el-col {
    & > .el-form-item {
      margin-right: 0px;
    }
  }
}
</style>
