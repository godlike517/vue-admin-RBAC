<script setup lang="tsx">
import type { FormInstance } from 'element-plus'
import type { TableColumn } from '~/components/BmTable'
import BmTable from '~/components/BmTable'
import type { FormSchema } from '~/components/BmForm'
import BmForm from '~/components/BmForm'
import { businessBillListApi } from '~/api/business'
import { useViewList } from '~/hooks/useViewList'

// import { CHANGE_AMOUNT_TYPE, PAY_METHOD } from '~/constant/fund'
import { formatDateMinute } from '~/utils/format'
import { keyEnter } from '~/utils'

const route = useRoute()

const projectId = computed(() => route.query.id as string)

const formRef = ref<FormInstance>()

const viewList = useViewList({
  dataListApi: businessBillListApi,
})

const schema: FormSchema[] = [
  {
    label: '订单ID',
    field: 'orderId',
    component: 'Input',
    componentProps: {
      placeholder: '请输入订单ID',
      maxlength: 19,
      clearable: true,
      showWordLimit: false,
      // 限制id只能输入数字
      formatter: (val: any) => {
        const value = val.replace(/[^\d]/g, '')
        viewList.dataForm.orderId = value
        return value
      },
      onKeyup: (evt) => {
        keyEnter(evt, () => {
          viewList.getDataList()
        })
      },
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
    field: 'orderId',
    label: '订单ID',
    slots: { default: ({ row }) => {
      return (
        <span>{ (row.orderId && row.orderId !== '0') ? row.orderId : '-' }</span>
      )
    } },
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
    field: 'changeAmount',
    label: '金额（元）',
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
    field: 'createDate',
    label: '交易时间',
    formatter: (_, __, value) => formatDateMinute(value),
  },
]

onMounted(async () => {
  viewList.dataForm.projectId = projectId.value
  // viewList.limit = 5
  await viewList.query()
})
</script>

<template>
  <div>
    <div class="item-title">
      金额明细
    </div>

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
    />
  </div>
</template>

<style scoped>

</style>
