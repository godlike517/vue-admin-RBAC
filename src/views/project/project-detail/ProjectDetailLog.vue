<script setup lang="tsx">
import { ElText } from 'element-plus'
import type { FormInstance } from 'element-plus'
import type { TableColumn } from '~/components/BmTable'
import BmTable from '~/components/BmTable'
import type { FormSchema } from '~/components/BmForm'
import BmForm from '~/components/BmForm'
import { projectLogListApi } from '~/api/project'
import { useViewList } from '~/hooks/useViewList'
import { PROJECT_CREATE_TYPE, PROJECT_LOG_TYPE } from '~/constant/project'
import { formatDateMinute } from '~/utils/format'
import { keyEnter } from '~/utils'

const route = useRoute()

const projectId = computed(() => route.query.id as string)

const formRef = ref<FormInstance>()

const viewList = useViewList({
  dataListApi: projectLogListApi,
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
    field: 'createDate',
    label: '时间',
    formatter: (_, __, value) => value ? formatDateMinute(value) : '-',
  },
  {
    field: 'createType',
    label: '操作终端',
    slots: { default: ({ row }) => {
      return (
        <div>{PROJECT_CREATE_TYPE[row.createType]?.label}</div>
      )
    } },
  },
  {
    field: 'createId',
    label: '操作人',
    slots: { default: ({ row }) => {
      return (
        (row.createName || row.createMobile)
          ? (
            <span>
              {row.createName}
              /
              {row.createMobile}
            </span>
            )
          : '-'
      )
    } },
  },
  {
    field: 'type',
    label: '动作',
    slots: { default: ({ row }) => {
      return (
        <div>{PROJECT_LOG_TYPE[row.type]?.label}</div>
      )
    } },
  },
  {
    field: 'detail',
    label: '动作详情',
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
      项目流程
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
