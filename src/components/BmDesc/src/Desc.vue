<script lang="tsx">
import type { PropType } from 'vue'
import { defineComponent } from 'vue'
import { ElDescriptions, ElDescriptionsItem } from 'element-plus'
import type { DescSchema } from './types'

export default defineComponent({
  name: 'BmDesc',

  props: {
    schema: {
      type: Array as PropType<DescSchema[]>,
      default: () => [],
    },

    data: {
      type: Object as PropType<Record<string, any>>,
      default: () => ({}),
    },

    align: {
      type: String as PropType<DescSchema['align']>,
      default: 'left',
    },

    labelAlign: {
      type: String as PropType<DescSchema['labelAlign']>,
      default: '',
    },

    className: {
      type: String,
      default: '',
    },

    labelClassName: {
      type: String,
      default: '',
    },

  },

  setup(props, { attrs, slots }) {
    function getDescriptionsItem() {
      return props.schema
        .filter(_ => typeof _.if === 'undefined' ? true : _.if(_))
        .map((item: DescSchema, index: number) => {
          return (
            <ElDescriptionsItem {...{
              align: props.align,
              labelAlign: props.labelAlign,
              className: props.className,
              labelClassName: props.labelClassName,
              ...item,
            }}
            >
              {{
                default: () =>
                  slots[item.field]?.({ item, index })
                  ?? item?.value?.(item)
                  ?? props.data[item.field],
                label: () => slots[`${item.field}-label`]?.({ item, index }),
              }}
            </ElDescriptionsItem>
          )
        })
    }

    return () => (
      <ElDescriptions {...attrs}>
        {{
          default: () => getDescriptionsItem(),
          title: () => slots?.title?.(),
          extra: () => slots?.extra?.(),
        }}
      </ElDescriptions>
    )
  },

})
</script>
