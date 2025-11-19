<script lang="tsx">
import { ElRadio, ElRadioButton, ElRadioGroup, ElTooltip } from 'element-plus'

export default {
  name: 'BmRadio',

  props: {
    options: {
      type: Array,
      default: () => [],
    },

    props: {
      type: Object,
      default: () => ({}),
    },

    type: String,

  },

  setup(props, { attrs }) {
    const labelKey = props?.props?.label ?? 'label'
    const valueKey = props?.props?.value ?? 'value'

    function getOption(item) {
      const Comp = props.type === 'button' ? ElRadioButton : ElRadio

      return (
        <Comp
          label={item?.[valueKey] ?? item}
          key={item?.[valueKey] ?? item}
          disabled={item.disabled}
        >
          {
            item?.[labelKey] ?? item
          }
        </Comp>
      )
    }

    return () => (
      <ElRadioGroup {...attrs}>
        {
          () => props.options.map((item: any) => (
            !item?.tip
              ? getOption(item)
              : (
                <div class="mr-8 flex items-center">
                  {
                    [
                      getOption(item),
                      <ElTooltip
                        content={item.tip}
                        placement="top"
                        popper-class="max-w-50 text-3.5!"
                      >
                        <i class="i-carbon-help-filled ml--6 text-3.5!" />
                      </ElTooltip>,
                    ]
                  }
                </div>
                )

          ))
        }
      </ElRadioGroup>
    )
  },
}
</script>
