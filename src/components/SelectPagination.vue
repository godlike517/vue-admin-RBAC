<script setup lang="ts">
import { useViewList } from '~/hooks/useViewList'

const props = defineProps({
  api: {
    type: Function as PropType<() => any>,
    required: true,
  },

  dataForm: {
    type: Object,
    default: () => ({}),
  },

  limit: {
    type: Number,
    default: 10,
  },

  searchKey: {
    type: String,
    default: 'name',
  },

  props: {
    type: Object,
    default: () => ({}),
  },
})

const attrs = useAttrs()

const labelKey = props?.props?.label ?? 'label'
const valueKey = props?.props?.value ?? 'value'

const viewList = useViewList({
  dataForm: props.dataForm,
  limit: props.limit,
  dataListApi: props.api,
})

function filterMethod(value: string) {
  viewList.dataForm[props.searchKey] = value

  viewList.getDataList()
}

viewList.getDataList()
</script>

<template>
  <ElSelect
    v-bind="attrs"
    filterable
    fit-input-width
    remote
    :filter-method="filterMethod"
  >
    <div :class="{ 'pb-8': viewList.total > viewList.limit }">
      <ElOption
        v-for="item in viewList.dataList"
        :key="item[valueKey]"
        :label="item[labelKey]"
        :value="item[valueKey]"
      />
    </div>

    <div
      v-if="viewList.total > viewList.limit"
      class="absolute bottom-0 left-0 right-0 h-8 flex-center border-t-1 rd-b-[var(--el-popper-border-radius)] bg-white"
    >
      <ElPagination
        v-model:current-page="viewList.page"
        v-model:page-size="viewList.limit"
        layout="prev,next"
        :total="viewList.total"
      />
    </div>
  </ElSelect>
</template>

<style scoped>

</style>
