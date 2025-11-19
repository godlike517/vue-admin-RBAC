<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import type { FormSchema } from '~/components/BmForm'
import BmForm from '~/components/BmForm'
import type { TableColumn } from '~/components/BmTable'
import BmTable from '~/components/BmTable'
import { useViewList } from '~/hooks/useViewList'

const formRef = ref<FormInstance>()

const viewList = useViewList({})

const schema: FormSchema[] = [
  {
    field: 'aaa',
    label: '流水号',
    component: 'Input',
    componentProps: {
      placeholder: '流水号',
      clearable: true,
    },

  },
  {
    field: 'aaa',
    label: '小工信息',
    component: 'Input',
    componentProps: {
      placeholder: '小工姓名/手机号',
      clearable: true,
    },

  },
  {
    field: 'aaa',
    label: '提现时间',
    component: 'DatePicker',
    componentProps: {
      type: 'daterange',
      startPlaceholder: '开始日期',
      endPlaceholder: '结束日期',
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
]

const columns: TableColumn[] = [
  {
    field: 'aaa',
    label: '流水号',
    minWidth: 200,
  },
  {
    field: 'aaa',
    label: '小工信息',
    minWidth: 200,
  },
  {
    field: 'aaa',
    label: '提现金额（元）',
    minWidth: 200,
  },
  {
    field: 'aaa',
    label: '提现方式',
    minWidth: 200,
  },
  {
    field: 'aaa',
    label: '提现时间',
    minWidth: 200,
  },
  {
    field: 'aaa',
    label: '账户余额（元）',
    minWidth: 200,
  },
]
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
    />
  </ContentWrap>
</template>

<style scoped>

</style>
