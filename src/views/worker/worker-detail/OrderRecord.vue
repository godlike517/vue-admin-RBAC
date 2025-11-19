<script setup lang="tsx">
import { ElText } from 'element-plus'
import type { TableColumn } from '~/components/BmTable'
import BmTable from '~/components/BmTable'
import BmForm from '~/components/BmForm'
import type { FormSchema } from '~/components/BmForm/src/types'
import { orderListApi } from '~/api/order'
import { useViewList } from '~/hooks/useViewList'
import { formatDateMinute } from '~/utils/format'
import { ORDER_STATUS } from '~/constant/order'

const route = useRoute()
const router = useRouter()

const workerId = computed(() => route.query.id as string)

const viewList = useViewList({
  dataListApi: orderListApi,
})

const formRef = ref()

// 表单
const schema = computed<FormSchema[]>(() => [
  {
    label: '所属商家',
    field: 'businessName',
    component: 'Input',
    componentProps: {
      placeholder: '请输入所属商家',
      clearable: true,
    },
  },
  {
    component: 'Button',
    componentProps: {
      name: '查询',
      type: 'primary',
      onClick: () => {
        viewList.getDataList()
      },
    },
  },
  {
    component: 'Button',
    componentProps: {
      name: '重置',
      onClick: () => {
        formRef.value?.resetFields()

        viewList.getDataList()
      },
    },
  },

])

// 表格
const columns: TableColumn[] = [
  {
    label: '接单时间',
    field: 'receiveTime',
    formatter: (_, __, value) => value ? formatDateMinute(value) : '-',
  },
  {
    label: '项目名称',
    field: 'name',
  },
  {
    field: 'businessName',
    label: '所属商家',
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
    label: '订单状态',
    field: 'status',
    slots: { default: ({ row }) => {
      return (
        <div>{ORDER_STATUS[row.status]?.label}</div>
      )
    } },
  },
  {
    label: '验收通过时间',
    field: 'finishTime',
    formatter: (_, __, value) => value ? formatDateMinute(value) : '-',
  },
  {
    label: '结算金额（元）',
    field: 'actualIncomeAmount',
  },
  {
    label: '操作',
    minWidth: 120,
    width: '120px',
    fixed: 'right',
    actions: [
      {
        name: '查看',
        onClick: ({ row }) => {
          const href = router.resolve({ name: 'ProjectDetail', query: { id: row.projectId } })
          window.open(href.href, '_blank')
        },
      },
    ],
  },
]

// 跳转商家详情
function goBusinessInfo(row: any) {
  const href = router.resolve({ name: 'BusinessInfo', query: { id: row.businessId } })
  window.open(href.href, '_blank')
}

onMounted(async () => {
  viewList.dataForm.workerId = workerId.value
  viewList.dataForm.sortInfo = { field: 'receiveTime', sort: 'desc' }
  await viewList.query()
})
</script>

<template>
  <div>
    <BmForm ref="formRef" v-model="viewList.dataForm" :schema="schema" inline />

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
  </div>
</template>

<style scoped>

</style>
