<script setup lang="ts">
import BmTable from '~/components/BmTable'
import { useViewList } from '~/hooks/useViewList'
import { businessAccountBindListApi } from '~/api/business'

const props = defineProps({
  businessAccountId: {
    type: String,
    default: '',
  },
})

const viewList = useViewList({
  dataListApi: businessAccountBindListApi,
})

const columns = [
  {
    field: 'businessName',
    label: '商家名称',
  },
  {
    field: 'joinDate',
    label: '加入时间',
  },
]

function updateList() {
  viewList.getDataList()
}

watch(
  () => props.businessAccountId,
  (val) => {
    if (val) {
      viewList.dataForm.businessAccountId = val
      viewList.getDataList()
    }
  },
  {
    immediate: true,
  },
)

defineExpose({
  updateList,
})
</script>

<template>
  <div>
    <BmTable
      v-model:current-page="viewList.page"
      v-model:page-size="viewList.limit"
      :data="viewList.dataList"
      :total="viewList.total"
      :columns="columns"
      align="center"
      show-overflow-tooltip
    />
  </div>
</template>

<style scoped>

</style>
