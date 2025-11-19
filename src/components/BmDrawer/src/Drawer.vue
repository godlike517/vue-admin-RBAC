<script lang="tsx">
import { defineComponent } from 'vue'
import type { DrawerProps } from 'element-plus'
import { ElDrawer, drawerProps } from 'element-plus'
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

  confirmButtonLoading: Boolean,

  closeOnClickModal: {
    type: Boolean,
    default: false,
  },

  size: {
    type: String as PropType<DrawerProps['size']>,
    default: '600px',
  },

}

export default defineComponent({
  name: 'BmDialog',

  props: {
    ...drawerProps,
    ...customProps,
  },

  emits: ['cancel', 'confirm'],

  setup(props, { attrs, slots, emit }) {
    function getSlotFooter() {
      return [
        props.showCancelButton && (
          <BmButton
            onClick={() => emit('cancel')}
          >
            {props.cancelButtonText}
          </BmButton>
        ),
        props.showConfirmButton && (
          <BmButton
            type="primary"
            loading={props.confirmButtonLoading}
            onClick={() => emit('confirm')}
          >
            {props.confirmButtonText}
          </BmButton>
        ),
      ]
    }

    const getBindValue = computed(() =>
      omit(
        {
          ...attrs,
          ...props,
        },
        Object.keys(customProps),
      ))

    return () => (
      <ElDrawer
        {
        ...{
          size: props.size,
          closeOnClickModal: props.closeOnClickModal,
          ...unref(getBindValue),
        }
        }
      >
        {{
          ...(
            (props.showCancelButton || props.showConfirmButton)
            && {
              footer: () => getSlotFooter(),
            }
          ),
          ...slots,
        }}
      </ElDrawer>
    )
  },

})
</script>
