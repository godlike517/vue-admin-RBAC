<script setup lang="tsx">
import type { FormInstance } from 'element-plus'
import { ElSwitch, ElTag } from 'element-plus'
import { toArray } from 'xe-utils'
import type { FormSchema } from '~/components/BmForm'
import BmForm from '~/components/BmForm'
import type { TableColumn } from '~/components/BmTable'
import BmTable from '~/components/BmTable'
import { useViewList } from '~/hooks/useViewList'
import { workerEnableApi, workerListApi } from '~/api/worker'
import { formatDateMinute } from '~/utils/format'
import { getDictItem, keyEnter } from '~/utils'

const router = useRouter()

const formRef = ref<FormInstance>()

const viewList = useViewList({
  dataListApi: workerListApi,
})

const schema: FormSchema[] = [
  {
    label: '实名认证',
    field: 'isReal',
    component: 'Select',
    componentProps: {
      options: toArray(getDictItem('WORKER_IS_REAL', false)),
      placeholder: '实名认证',
      clearable: true,
      class: 'w-44!',
      onChange: () => {
        viewList.getDataList()
      },
    },
  },
  {
    label: '签约状态',
    field: 'signFlowStatus',
    component: 'Select',
    componentProps: {
      options: toArray(getDictItem('WORKER_CONTRACT_STATUS', false)),
      placeholder: '签约状态',
      class: 'w-44!',
      clearable: true,
      onChange: () => {
        viewList.getDataList()
      },
    },
  },
  {
    label: '账号ID',
    field: 'workerId',
    component: 'Input',
    componentProps: {
      placeholder: '账号ID',
      maxlength: 19,
      showWordLimit: false,
      // 限制id只能输入数字
      formatter: (val: any) => {
        const value = val.replace(/[^\d]/g, '')
        viewList.dataForm.workerId = value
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
    label: '小工信息',
    field: 'workerKey',
    component: 'Input',
    componentProps: {
      placeholder: '小工信息',
      onKeyup: (evt) => {
        keyEnter(evt, () => {
          viewList.getDataList()
        })
      },
    },
  },
  {
    label: '注册时间',
    field: 'startCreateDate,endCreateDate',
    component: 'DatePicker',
    componentProps: {
      type: 'daterange',
      startPlaceholder: '注册开始日期',
      endPlaceholder: '注册结束日期',
      valueFormat: 'YYYY-MM-DD HH:mm:ss',
      clearable: true,
      defaultTime: [new Date(0, 0, 0, 0, 0, 0), new Date(11, 11, 11, 23, 59, 59)],
      onChange: () => {
        viewList.getDataList()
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

// 账户启用
async function workerEnableChange(data) {
  await workerEnableApi(data)

  ElMessage.success('操作成功')

  viewList.query()
}

const columns: TableColumn[] = [
  {
    field: 'workerId',
    label: '账号ID',
    minWidth: 120,
  },
  {
    field: 'account',
    label: '小工信息',
    minWidth: 180,
    showOverflowTooltip: false,
    slots: { default: ({ row }) => {
      return (
        <div class="flex flex-col gap-1">
          <div>{row.name || '-'}</div>
          <div>{row.mobile || '-'}</div>
          <div class="flex flex-center gap-2">
            <ElTag type={row.isReal ? 'success' : 'warning'} size="small">{getDictItem('WORKER_IS_REAL')[row.isReal]?.label}</ElTag>
            <ElTag type={row.signFlowStatus === 20 ? 'success' : 'warning'} size="small">{getDictItem('WORKER_CONTRACT_STATUS')[row.signFlowStatus]?.label}</ElTag>
          </div>
        </div>
      )
    } },
  },
  {
    field: 'createDate',
    label: '注册时间',
    minWidth: 120,
    sortable: 'custom',
    formatter: (_, __, value) => formatDateMinute(value),
  },
  {
    field: 'account',
    label: '启用/禁用',
    slots: { default: ({ row }) => {
      return (
        <ElSwitch
          modelValue={row.isEnable}
          activeValue={1}
          inactiveValue={0}
          onClick={() => workerEnableChange({ workerId: row.workerId, isEnable: +!row.isEnable })}
        >
        </ElSwitch>

      )
    } },
  },
  {
    label: '操作',
    minWidth: 120,
    fixed: 'right',
    actions: [
      {
        name: '详情',
        onClick: ({ row }) => {
          router.push({ name: 'WorkerDetail', query: { id: row.workerId } })
        },
      },
    ],
  },
]

onMounted(async () => {
  await viewList.query()
})
</script>

<template>
  <ContentWrap>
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
  </ContentWrap>
</template>

<style scoped>
</style>
