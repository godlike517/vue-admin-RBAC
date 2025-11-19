<script lang="tsx">
import { ref } from 'vue'
import { ElOption, ElSelect } from 'element-plus'

export default {
  name: 'BmSelect',

  props: {
    options: {
      type: Array,
      default: () => [],
    },

    props: {
      type: Object,
      default: () => ({}),
    },

    remoteMethod: {
      type: Function,
      default: () => {},
    },
  },

  setup(props: Record<string, any>, { attrs }: Record<string, any>) {
    const _options = ref<any[]>([])

    watch(
      () => props.options,
      () => {
        _options.value = props.options
      },
      {
        immediate: true,
      },
    )

    const labelKey = props?.props?.label ?? 'label'
    const valueKey = props?.props?.value ?? 'value'

    function getOption(item) {
      return (
        <ElOption
          label={item?.[labelKey] ?? item}
          value={item?.[valueKey] ?? item}
          key={item?.[valueKey] ?? item}
          disabled={item.disabled}
        />
      )
    }

    function remoteMethodHandler(value?: string) {
      const resolve = (list: any[]) => {
        _options.value = list
      }

      props.remoteMethod(value, resolve)
    }

    return () => (
      <ElSelect
        {...{
          ...attrs,
          remoteMethod: remoteMethodHandler,
        }}
      >
        {
          () => _options.value.map(item => getOption(item))
        }
      </ElSelect>
    )
  },
}
</script>
