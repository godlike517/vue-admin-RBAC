<script lang="tsx">
import { ElCheckbox, ElCheckboxButton, ElCheckboxGroup } from 'element-plus'

export default {
  name: 'BmCheckbox',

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
      const Comp = props.type === 'button' ? ElCheckboxButton : ElCheckbox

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
      <ElCheckboxGroup {...attrs}>
        {
          () => props.options.map(item => getOption(item))
        }
      </ElCheckboxGroup>
    )
  },
}
</script>
