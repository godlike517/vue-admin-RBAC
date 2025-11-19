<script setup lang="tsx">
import { ElText } from 'element-plus'
import type { TableColumn } from '~/components/BmTable'
import BmTable from '~/components/BmTable'
import { useViewList } from '~/hooks/useViewList'
import { workerEvaluateListApi } from '~/api/worker'
import { formatDateMinute } from '~/utils/format'

const route = useRoute()
const router = useRouter()

const workerId = computed(() => route.query.id as string)

const viewList = useViewList({
  dataListApi: workerEvaluateListApi,
})

// 表格
const columns: TableColumn[] = [
  {
    field: 'createDate',
    label: '添加时间',
    minWidth: 120,
    formatter: (_, __, value) => formatDateMinute(value),
  },
  {
    field: 'createName',
    label: '添加人',
    minWidth: 120,
    showOverflowTooltip: false,
    slots: { default: ({ row }) => {
      return (
        <div class="flex flex-col items-start gap-1">
          <div>
            {row.createName || '-'}
            /
            {row.createMobile || '-'}
          </div>
        </div>
      )
    } },
  },
  {
    field: 'businessName',
    label: '添加商家',
    minWidth: 120,
    slots: { default: ({ row }) => {
      return (
        <div>
          <ElText class="mx-1 cursor-pointer" type="primary" onClick={goBusinessInfo.bind(this, row)}>{row.businessName}</ElText>
        </div>
      )
    } },
  },
  {
    field: 'createName',
    label: '添加标签',
    minWidth: 120,
    showOverflowTooltip: false,
    slots: { default: ({ row }) => {
      if (!row.orderEvaluateLabelList || !row.orderEvaluateLabelList.length)
        return <span>-</span>
      return (
        <div class="flex flex-center flex-wrap gap-1">
          {row.orderEvaluateLabelList.map((v) => {
            return (
              <el-tag size="small">
                {v.businessLabelName}
              </el-tag>
            )
          })}
        </div>
      )
    } },
  },
  {
    field: 'content',
    label: '评价内容',
    minWidth: 120,
  },
  {
    label: '操作',
    minWidth: 120,
    fixed: 'right',
    actions: [
      {
        name: '查看项目',
        onClick: ({ row }) => {
          router.push({ name: 'ProjectDetail', query: { id: row.projectId } })
        },
      },
    ],
  },
]

// 跳转商家详情
function goBusinessInfo(row: any) {
  router.push({ name: 'BusinessInfo', query: { id: row.businessId } })
}

onMounted(async () => {
  viewList.dataForm.workerId = workerId.value
  await viewList.query()
})
</script>

<template>
  <BmTable
    v-model:current-page="viewList.page"
    v-model:page-size="viewList.limit"
    :loading="viewList.loading"
    :total="viewList.total"
    :columns="columns"
    :data="viewList.dataList"
    align="center"
    show-overflow-tooltip
    @sort-change="viewList.dataListSortChangeHandler"
  />
</template>

<style scoped>

</style>
