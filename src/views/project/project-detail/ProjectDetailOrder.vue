<script setup lang="tsx">
import { ElText } from 'element-plus'
import type { TableColumn } from '~/components/BmTable'
import BmTable from '~/components/BmTable'
import AmountTooltip from '~/components/AmountTooltip.vue'
import { orderListApi } from '~/api/order'
import { useViewList } from '~/hooks/useViewList'
import { ORDER_STATUS } from '~/constant/order'
import { formatDateMinute } from '~/utils/format'

const route = useRoute()
const router = useRouter()

const projectId = computed(() => route.query.id as string)

const viewList = useViewList({
  dataListApi: orderListApi,
})

const columns: TableColumn[] = [
  {
    field: 'orderId',
    label: '订单ID',
    slots: { default: ({ row }) => {
      return (
        <span>{ (row.orderId && row.orderId !== '0') ? row.orderId : '-' }</span>
      )
    } },
  },
  {
    field: 'workerId',
    label: '接单小工',
    slots: { default: ({ row }) => {
      return (
        <div>
          <ElText class="mx-1 cursor-pointer" type="primary" onClick={goWorkerInfo.bind(this, row)}>
            {row.workerName}
            /
            {row.workerMobile}
          </ElText>
        </div>
      )
    } },
  },
  {
    label: '订单状态',
    field: 'status',
    slots: { default: ({ row }) => {
      return (
        <div>{ORDER_STATUS[row.status]?.label}</div>
      )
    } },
  },
  {
    field: 'serviceStartTime',
    label: '服务开始时间',
    formatter: (_, __, value) => value ? formatDateMinute(value) : '-',
  },
  {
    field: 'serviceEndTime',
    label: '服务结束时间',
    formatter: (_, __, value) => value ? formatDateMinute(value) : '-',
  },
  {
    field: 'actualIncomeAmount',
    label: '订单金额（元）',
    slots: {
      default: ({ row }: any) => {
        return (
          <div class="flex items-center justify-center">
            <span class="mr-1">
              {row.actualIncomeAmount}
            </span>
            <AmountTooltip info={row} amountType={1} />
          </div>
        )
      },
    },
  },
  // {
  //   label: '操作',
  //   width: '70',
  //   fixed: 'right',
  //   actions: [
  //     {
  //       name: '详情',
  //       onClick: ({ row }) => {
  //         router.push({ name: 'OrderDetail', query: { id: row.orderId } })
  //       },
  //     },
  //   ],
  // },
]

// 跳转小工详情
function goWorkerInfo(row: any) {
  router.push({ name: 'WorkerDetail', query: { id: row.workerId } })
}

onMounted(async () => {
  viewList.dataForm.projectId = projectId.value
  // viewList.limit = 5
  await viewList.query()
})
</script>

<template>
  <div>
    <div class="item-title">
      订单信息
    </div>
    <BmTable
      v-model:current-page="viewList.page"
      v-model:page-size="viewList.limit"
      :loading="viewList.loading"
      :total="viewList.total"
      :columns="columns"
      :data="viewList.dataList"
      align="center"
      show-overflow-tooltip
    />
  </div>
</template>

<style scoped>

</style>
