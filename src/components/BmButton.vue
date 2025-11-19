<script  lang="tsx">
import { defineComponent } from 'vue'
import { ElButton } from 'element-plus'

export default defineComponent({
  name: 'BmButton',

  props: {
    name: String,
  },

  setup(props, { slots, attrs }) {
    return () => (
      <ElButton {...attrs}>
        {
          () => slots.default?.() ?? props.name
        }
      </ElButton>
    )
  },

})
</script>
