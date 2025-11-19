<script setup lang="tsx">
import { ElCascader } from 'element-plus'
import { getAreaCache } from '~/utils'

const props = defineProps({
  // 是否严格的遵守父子节点不互相关联
  checkStrictly: {
    type: Boolean,
    default: true,
  },

  // 是否多选
  multiple: {
    type: Boolean,
    default: false,
  },

})

const emit = defineEmits(['change'])

const cascaderRef = ref()

const options = await getAreaCache()

function handChange(val: any) {
  if (!props.multiple)
    cascaderRef.value.togglePopperVisible()
  emit('change', val)
}

const attrs = useAttrs()
</script>

<template>
  <ElCascader
    ref="cascaderRef"
    v-bind="{ ...attrs, ...props }"
    :options="options"
    :props="{
      value: 'areaId',
      label: 'areaName',
      children: 'children',
      checkStrictly,
      multiple,
    }"
    @change="handChange"
  />
</template>

<style scoped lang="scss">

</style>
