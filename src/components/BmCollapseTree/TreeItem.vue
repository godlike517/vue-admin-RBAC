<script setup lang="ts">
import type { PropType } from 'vue'
import { eachTree } from 'xe-utils'

const props = defineProps({
  options: {
    type: Object as PropType<Recordable>,
    default: () => ({}),
  },
})

const emit = defineEmits(['change'])

const model = inject<Ref<any[]>>('model', ref([]))
const configs = inject<any>('configs', {})

// 选项平铺
const optionsFlat = computed(() => {
  const list: any[] = []

  eachTree([props.options], (item) => {
    list.push(item)
  })

  return list
})

// 选项ids
const optionsIds = computed(() => optionsFlat.value.map (_ => _[configs.value.value]))

// 选中值
// const checked = computed({
//   get: () => {
//     return model.value.filter(i => optionsIds.value.includes(i))
//   },
//   set: (value) => {
//     const ids = model.value.filter(i => !optionsIds.value.includes(i))
//     model.value = [...ids, ...value]
//   },
// })

const checked = ref<string[]>([])
watch(
  () => model,
  () => {
    checked.value = model.value.filter(i => optionsIds.value.includes(i))
  },
  {
    immediate: true,
    deep: true,
  },
)

// 更新 model
function updateModel(value) {
  const ids = model.value.filter(i => !optionsIds.value.includes(i))
  model.value = [...ids, ...value]
}

// 选中父级
function checkedParent(id) {
  const item = optionsFlat.value.find(_ => _[configs.value.value] === id)

  if (item?.parentId)
    checkedChange(true, item.parentId)
}

// 全选
function handleCheckAllChange(val) {
  checked.value = val ? optionsIds.value : []

  updateModel(checked.value)

  emit('change', checked.value)
}

// 单选
function checkedChange(value, id) {
  if (value) {
    if (!checked.value.includes(id)) {
      checked.value = [...checked.value, id]

      checkedParent(id)
    }
  }
  else {
    if (checked.value.includes(id))
      checked.value = checked.value.filter(i => i !== id)
  }

  updateModel(checked.value)

  emit('change', checked.value)
}
provide('checkedChange', checkedChange)
</script>

<template>
  <ElCollapseItem v-if="props.options[configs.children]?.length">
    <template #title>
      <div class="w-full">
        <div class="flex items-center justify-between px-2">
          <!-- title -->
          <ElCheckbox
            :key="+model.includes(props.options[configs.value])"
            :checked="model.includes(props.options[configs.value])"
            @click.stop
            @change="(value) => checkedChange(value, props.options[configs.value])"
          >
            {{ props.options[configs.label] }}
          </ElCheckbox>

          <ElCheckbox
            :model-value="checked.length === optionsIds.length"
            :indeterminate="checked.length > 0 && checked.length < optionsIds.length"
            @click.stop
            @change="handleCheckAllChange"
          >
            全选
          </ElCheckbox>
        </div>
      </div>
    </template>

    <!-- content -->
    <div class="px-2">
      <CollapseContent
        :options="props.options[configs.children]"
      >
        <template #default="scope">
          <slot v-bind="scope" />
        </template>
      </CollapseContent>
    </div>
  </ElCollapseItem>
  <div v-else class="el-collapse-item__header px-2">
    <div>
      <slot :data="props.options">
        <ElCheckbox
          :key="+model.includes(props.options[configs.value])"
          :checked="model.includes(props.options[configs.value])"
          @click.stop
          @change="(value) => checkedChange(value, props.options[configs.value])"
        >
          {{ props.options[configs.label] }}
        </ElCheckbox>
      </slot>
    </div>
  </div>
</template>

<style scoped>

</style>
