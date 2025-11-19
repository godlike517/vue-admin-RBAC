<script setup lang="tsx">
import type { FormInstance } from 'element-plus'
import { toArray } from 'xe-utils'
import type { FormSchema } from '~/components/BmForm'
import BmForm from '~/components/BmForm'
import type { TableColumn } from '~/components/BmTable'
import BmTable from '~/components/BmTable'
import AmountTooltip from '~/components/AmountTooltip.vue'
import { serviceCategoryListApi } from '~/api/service'
import { projectListApi } from '~/api/project'
import { useViewList } from '~/hooks/useViewList'
import { PROJECT_RECEIVE_TYPE, PROJECT_STATUS } from '~/constant/project'
import { formatDateMinute } from '~/utils/format'
import { areaAmapListTreeApi } from '~/api/area'

const router = useRouter()

const formRef = ref<FormInstance>()

const viewList = useViewList({
  dataListApi: projectListApi,
})

// 区域
const areaTree = ref<any>([])

// 服务类型
const serviceCategoryList = ref([] as any)

const schema = computed<FormSchema[]>(() => [
  {
    label: '发布时间',
    field: 'createStartTime,createEndTime',
    component: 'DatePicker',
    componentProps: {
      type: 'daterange',
      startPlaceholder: '开始日期',
      endPlaceholder: '结束日期',
      valueFormat: 'YYYY-MM-DD HH:mm:ss',
      clearable: true,
      defaultTime: [new Date(0, 0, 0, 0, 0, 0), new Date(11, 11, 11, 23, 59, 59)],
      onChange: () => {
        viewList.getDataList()
      },
    },
  },
  {
    field: 'businessKey',
    label: '商家信息',
    component: 'Input',
    componentProps: {
      placeholder: '商家名称/登录手机号',
      clearable: true,
      class: 'w-44!',
    },
  },
  {
    field: 'projectKey',
    label: '项目信息',
    component: 'Input',
    componentProps: {
      placeholder: '项目名称/项目ID',
      clearable: true,
      class: 'w-44!',
    },
  },
  {
    field: 'serviceCategoryId',
    label: '项目品类',
    component: 'Cascader',
    componentProps: {
      placeholder: '请选择（可搜索）',
      options: serviceCategoryList.value,
      props: {
        label: 'categoryName',
        value: 'categoryId',
        children: 'childList',
      },
      filterable: true,
      clearable: true,
      class: 'w-44!',
      onChange: (val: any) => {
        if (val.length === 1)
          viewList.dataForm.serviceCategoryId = val[0]
        else if (val.length === 2)
          viewList.dataForm.serviceCategoryId = val[1]
        else
          viewList.dataForm.serviceCategoryId = ''

        viewList.getDataList()
      },
    },
  },
  {
    field: 'address',
    label: '所属区域',
    component: 'Cascader',
    componentProps: {
      options: areaTree.value,
      placeholder: '请输入',
      props: {
        label: 'areaName',
        value: 'areaName',
        // checkStrictly: true,
        multiple: true,
      },
      collapseTags: true,
      filterable: true,
      clearable: true,
      class: 'w-44!',
      onChange: (val: any) => {
        viewList.dataForm.provinceNames = []
        viewList.dataForm.cityNames = []

        // 遍历循环val获取省市名称
        val.forEach((v) => {
          const province = v[0]
          const city = v[1]
          if (province) {
            // 判断是否已添加过省
            if (!viewList.dataForm.provinceNames.includes(province))
              viewList.dataForm.provinceNames.push(province)
          }
          if (city) {
            // 判断是否已添加过市
            if (!viewList.dataForm.cityNames.includes(city))
              viewList.dataForm.cityNames.push(city)
          }
        })

        viewList.getDataList()
      },
    },
  },
  {
    field: 'status',
    label: '项目状态',
    component: 'Select',
    componentProps: {
      placeholder: '请选择',
      clearable: true,
      class: 'w-44!',
      options: toArray(PROJECT_STATUS),
      onChange: () => {
        viewList.getDataList()
      },
    },
  },
  {
    field: 'workerKey',
    label: '接单小工',
    component: 'Input',
    componentProps: {
      placeholder: '小工姓名/登录手机号',
      clearable: true,
      class: 'w-44!',
    },
  },
  {
    field: 'receiveType',
    label: '接单方式',
    component: 'Select',
    componentProps: {
      placeholder: '请选择',
      clearable: true,
      class: 'w-44!',
      options: toArray(PROJECT_RECEIVE_TYPE),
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

        viewList.dataForm.provinceNames = []
        viewList.dataForm.cityNames = []

        viewList.getDataList()
      },
    },
  },
])

const columns = computed<TableColumn[]>(() => [
  {
    field: 'projectId',
    label: '项目信息',
    minWidth: 170,
    slots: {
      default: ({ row }: any) => {
        return (
          <div>
            <p>{row.name || '-'}</p>
            <p>{row.projectId || '-'}</p>
          </div>
        )
      },
    },
  },
  {
    field: 'status',
    label: '项目状态',
    minWidth: 80,
    slots: {
      default: ({ row }: any) => {
        return (
          <div>
            <p>{PROJECT_STATUS[row.status].label}</p>
          </div>
        )
      },
    },
  },
  {
    field: 'createDate',
    label: '发布时间',
    minWidth: 150,
    sortable: 'custom',
    formatter: (_, __, value) => formatDateMinute(value),
  },
  {
    field: 'businessId',
    label: '商家信息',
    minWidth: 200,
    slots: {
      default: ({ row }: any) => {
        return (
          <div>
            <p>{row.businessName || '-'}</p>
            <p>{row.businessId || '-'}</p>
          </div>
        )
      },
    },
  },
  {
    field: 'address',
    label: '项目地址',
    minWidth: 150,
    slots: {
      default: ({ row }: any) => {
        return (
          <span>
            {row.businessShopName}
            {row.provinceName}
            {row.cityName}
            {row.areaName}
            {row.pointDetailAddress}
            {row.address}
          </span>
        )
      },
    },
  },
  {
    field: 'peopleCount',
    label: '项目所需人数',
    minWidth: 115,
  },
  {
    field: 'actualExpendAmount',
    label: '实际消费（元）',
    minWidth: 130,
    slots: {
      default: ({ row }: any) => {
        return (
          <div class="flex items-center justify-center">
            <span class="mr-1">
              {row.actualExpendAmount}
            </span>
            <AmountTooltip info={row} />
          </div>
        )
      },
    },
  },

  {
    label: '操作',
    fixed: 'right',
    actions: [
      {
        name: '详情',
        onClick: ({ row }) => {
          router.push({ name: 'ProjectDetail', query: { id: row.projectId } })
        },
      },
    ],
  },
])

async function getAreaTree() {
  // 只保留省市
  const { data } = await areaAmapListTreeApi({ level: 2 })
  areaTree.value = data
}

// 获取项目品类列表
async function getCategoryList() {
  const { data } = await serviceCategoryListApi({ isAll: 0 })
  serviceCategoryList.value = data
}

onMounted(async () => {
  await viewList.query()
  getAreaTree()
  getCategoryList()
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
