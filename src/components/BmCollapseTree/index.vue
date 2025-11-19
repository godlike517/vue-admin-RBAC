<script setup lang="ts">
import type { PropType } from 'vue'
import { merge } from 'xe-utils'
import type { Configs } from './types'
import { DEFAULT_PROPS } from './helper'

const props = defineProps({
  modelValue: {
    type: Array as PropType<any[]>,
    default: () => [],
  },

  options: {
    type: Array as PropType<any[]>,
    default: () => [],
  },

  props: {
    type: Object as PropType<Configs>,
    default: () => ({ }),
  },

  defaultExpandAll: Boolean,
})

const emit = defineEmits(['update:modelValue'])

// 配置
const configs = computed(() => merge(DEFAULT_PROPS, props.props))
provide('configs', configs)

// 值
const model = computed({
  get: () => {
    return props.modelValue
  },
  set: (value) => {
    emit('update:modelValue', value)
  },
})
provide('model', toRef(model))

const expand = ref<number[]>([])
if (props.defaultExpandAll)
  expand.value = Array.from({ length: props.options.length }).map((_, i) => i)
</script>

<template>
  <ElCollapse
    v-model="expand"
  >
    <TreeItem
      v-for="(item, index) in props.options"
      :key="item[configs.value]"
      :options="item"
      :name="index"
    >
      <template #default="scope">
        <slot v-bind="scope" />
      </template>
    </TreeItem>
  </ElCollapse>
</template>

<style scoped>

</style>
