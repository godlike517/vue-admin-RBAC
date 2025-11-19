<script setup lang="tsx">
import type { FormInstance } from 'element-plus'
import { toArray } from 'xe-utils'
import type { FormSchema } from '~/components/BmForm'
import BmForm from '~/components/BmForm'
import type { TableColumn } from '~/components/BmTable'
import BmTable from '~/components/BmTable'
import { insuranceBillListApi } from '~/api/insurance'
import { useViewList } from '~/hooks/useViewList'
import { TRANSACTION_TYPE } from '~/constant/insurance'
import { formatDateMinute } from '~/utils/format'

const router = useRouter()

const formRef = ref<FormInstance>()

const amountStatistics = ref<any>({
  expenseCount: '',
  incomeCount: '',
})

const viewList = useViewList({
  dataListApi: insuranceBillListApi,
})

const schema: FormSchema[] = [
  {
    field: 'startCreateDate,endCreateDate',
    component: 'DatePicker',
    label: '交易时间',
    componentProps: {
      startPlaceholder: '开始日期',
      endPlaceholder: '结束日期',
      type: 'daterange',
      valueFormat: 'YYYY-MM-DD HH:mm:ss',
      clearable: true,
      defaultTime: [new Date(0, 0, 0, 0, 0, 0), new Date(11, 11, 11, 23, 59, 59)],
      onChange: () => {
        updateListAndStatistics()
      },
    },
  },
  {
    field: 'type',
    label: '交易类型',
    component: 'Select',
    componentProps: {
      options: toArray(TRANSACTION_TYPE),
      placeholder: '请选择交易类型',
      clearable: true,
      class: 'w-44!',
    },
  },
  {
    field: 'workerKey',
    label: '小工信息',
    component: 'Input',
    componentProps: {
      placeholder: '小工姓名/手机号',
      clearable: true,
      maxlength: 11,
      class: 'w-44!',
    },
  },
  {
    component: 'Button',
    componentProps: {
      name: '查询',
      type: 'primary',
      onClick: () => {
        updateListAndStatistics()
      },
    },
  },
  {
    component: 'Button',
    componentProps: {
      name: '重置',
      onClick: () => {
        formRef.value?.resetFields()

        updateListAndStatistics()
      },
    },
  },
]

const columns: TableColumn[] = [
  {
    field: 'createDate',
    label: '交易时间',
    formatter: (_, __, value) => formatDateMinute(value),
  },
  {
    field: 'type',
    label: '交易类型',
    slots: { default: ({ row }) => {
      return (
        <span>{ TRANSACTION_TYPE[row.type]?.label }</span>
      )
    } },
  },
  {
    field: 'changeAmount',
    label: '交易金额（元）',
  },
  // {
  //   field: 'projectName',
  //   label: '项目信息',
  //   slots: { default: ({ row }) => {
  //     return (
  //       <div class="w-full cursor-pointer whitespace-pre-line" onClick={goProjectInfo.bind(this, row)}>
  //         <div class="line-clamp-1 px-1 c-primary">{ row.projectName || '-' }</div>
  //         <div class="line-clamp-1 px-1 c-primary">{ row.projectId || '-' }</div>
  //       </div>
  //     )
  //   } },
  // },
  // {
  //   field: 'orderId',
  //   label: '订单ID',
  // },
  {
    field: 'workerName',
    label: '小工信息',
    slots: { default: ({ row }) => {
      return (
        <div class="cursor-pointer" onClick={goWorkerInfo.bind(this, row)}>
          <p class="c-primary">{ row.workerName || '-' }</p>
          <p class="c-primary">{ row.workerMobile || '-' }</p>
        </div>
      )
    } },
  },
]

// 跳转项目详情
function goProjectInfo(row: any) {
  router.push({ name: 'ProjectDetail', query: { id: row.projectId } })
}

// 跳转小工详情
function goWorkerInfo(row: any) {
  router.push({ name: 'WorkerDetail', query: { id: row.workerId } })
}

// 统计数据
async function getAmountStatistics() {
  const { data } = await insuranceBillListApi({ ...viewList.dataForm, ...{ page: 1, limit: 1 } })
  amountStatistics.value = data
}

// 更新列表和统计值
function updateListAndStatistics() {
  viewList.getDataList()
  getAmountStatistics()
}

onMounted(async () => {
  updateListAndStatistics()
})
</script>

<template>
  <ContentWrap>
    <BmForm
      ref="formRef"
      v-model="viewList.dataForm"
      :schema="schema"
      inline
    />

    <div class="m-b-4">
      统计：保险费用（平台垫付）总额 <span class="c-primary">{{ amountStatistics.expenseCount }}</span> 元，保险费用（师傅回款）总额 <span class="c-primary">{{ amountStatistics.incomeCount }}</span>  元
    </div>

    <BmTable
      v-model:current-page="viewList.page"
      v-model:page-size="viewList.limit"
      :loading="viewList.loading"
      :data="viewList.dataList"
      :total="viewList.total"
      :columns="columns"
      align="center"
      show-overflow-tooltip
    />
  </ContentWrap>
</template>

<style scoped>

</style>
