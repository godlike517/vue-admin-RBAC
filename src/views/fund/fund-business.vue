<script setup lang="tsx">
import { ElText } from 'element-plus'
import type { FormInstance } from 'element-plus'
import { toArray } from 'xe-utils'
import type { FormSchema } from '~/components/BmForm'
import BmForm from '~/components/BmForm'
import type { TableColumn } from '~/components/BmTable'
import BmTable from '~/components/BmTable'
import { businessBillListApi } from '~/api/business'
import { useViewList } from '~/hooks/useViewList'
import { CHANGE_AMOUNT_TYPE, PAY_METHOD } from '~/constant/fund'
import { formatDateMinute } from '~/utils/format'

const router = useRouter()

const formRef = ref<FormInstance>()

const viewList = useViewList({
  dataListApi: businessBillListApi,
})

const schema: FormSchema[] = [
  {
    field: 'projectId',
    label: '项目ID',
    component: 'Input',
    componentProps: {
      placeholder: '请输入项目ID',
      // clearable: true,
      maxlength: 19,
      showWordLimit: false,
      // 限制id只能输入数字
      formatter: (val: any) => {
        const value = val.replace(/[^\d]/g, '')
        viewList.dataForm.projectId = value
        return value
      },
    },
  },
  {
    field: 'orderId',
    label: '订单ID',
    component: 'Input',
    componentProps: {
      placeholder: '请输入订单ID',
      // clearable: true,
      maxlength: 19,
      showWordLimit: false,
      // 限制id只能输入数字
      formatter: (val: any) => {
        const value = val.replace(/[^\d]/g, '')
        viewList.dataForm.orderId = value
        return value
      },
    },
  },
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
        viewList.getDataList()
      },
    },
  },
  {
    field: 'changeAmountType',
    label: '交易类型',
    component: 'Select',
    componentProps: {
      options: toArray(CHANGE_AMOUNT_TYPE),
      placeholder: '请选择交易类型',
      clearable: true,
      class: 'w-44!',
      onChange: () => {
        viewList.getDataList()
      },
    },
  },
  {
    field: 'payMethod',
    label: '交易方式',
    component: 'Select',
    componentProps: {
      options: toArray(PAY_METHOD),
      placeholder: '请选择交易方式',
      clearable: true,
      class: 'w-44!',
      onChange: () => {
        viewList.getDataList()
      },
    },
  },
  {
    field: 'businessKey',
    label: '所属商家',
    component: 'Input',
    componentProps: {
      placeholder: '请输入商家名称/ID',
      // clearable: true,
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
]

const columns: TableColumn[] = [
  {
    field: 'projectId',
    label: '项目ID',
  },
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
    field: 'createDate',
    label: '交易时间',
    formatter: (_, __, value) => formatDateMinute(value),
  },
  {
    field: 'changeAmountTypeEnum',
    label: '交易类型',
    // slots: { default: ({ row }) => {
    //   return (
    //     <span>{ CHANGE_AMOUNT_TYPE[row.changeAmountType]?.label }</span>
    //   )
    // } },
  },
  {
    field: 'payMethodEnum',
    label: '交易方式',
    // slots: { default: ({ row }) => {
    //   return (
    //     <span>{ PAY_METHOD[row.payMethod]?.label }</span>
    //   )
    // } },
  },
  {
    field: 'changeAmount',
    label: '交易金额（元）',
  },
  {
    field: 'businessName',
    label: '所属商家',
    slots: { default: ({ row }) => {
      return (
        <div>
          <ElText class="mx-1 cursor-pointer" type="primary" onClick={goBusinessInfo.bind(this, row)}>{row.businessName}</ElText>
        </div>
      )
    } },
  },
  {
    field: 'balance',
    label: '账户余额（元）',
    slots: { default: ({ row }) => {
      return (
        <span>{ (row.balance && row.balance !== '0') ? row.balance : '-' }</span>
      )
    } },
  },
]

// 跳转商家详情
function goBusinessInfo(row: any) {
  router.push({ name: 'BusinessInfo', query: { id: row.businessId } })
}

onMounted(() => {
  viewList.query()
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
