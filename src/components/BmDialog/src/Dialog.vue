<script lang="tsx">
import { defineComponent } from 'vue'
import { ElDialog, dialogProps } from 'element-plus'
import { omit } from 'xe-utils'
import BmButton from '~/components/BmButton.vue'

const customProps = {
  showConfirmButton: {
    type: Boolean,
    default: true,
  },
  showCancelButton: {
    type: Boolean,
    default: true,
  },
  cancelButtonText: {
    type: String,
    default: '取消',
  },
  confirmButtonText: {
    type: String,
    default: '确认',
  },
}
export default defineComponent({
  name: 'BmDialog',

  props: {
    ...dialogProps,
    ...customProps,
  },

  emits: ['cancel', 'confirm'],

  setup(props, { attrs, slots, emit }) {
    function getSlotFooter() {
      return [
        props.showCancelButton && <BmButton onClick={() => emit('cancel')}>{props.cancelButtonText}</BmButton>,
        props.showConfirmButton && <BmButton type="primary" onClick={() => emit('confirm')}>{props.confirmButtonText}</BmButton>,
      ]
    }

    const getBindValue = computed(() => omit({ ...attrs, ...props }, Object.keys(customProps)))

    return () => (
      <ElDialog {...unref(getBindValue)}>
        {{
          ...((props.showCancelButton || props.showConfirmButton) && {
            footer: () => getSlotFooter(),
          }),
          ...slots,
        }}
      </ElDialog>
    )
  },

})
</script>
