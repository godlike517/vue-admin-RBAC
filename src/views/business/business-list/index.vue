<script setup lang="tsx">
import type { FormInstance } from 'element-plus'
import { ElMessageBox, ElSwitch } from 'element-plus'
import BusinessSave from '../components/BusinessSave.vue'
import AccountSet from '../components/AccountSet.vue'
import type { FormSchema } from '~/components/BmForm'
import BmForm from '~/components/BmForm'
import type { TableColumn } from '~/components/BmTable'
import BmTable from '~/components/BmTable'
import { useViewList } from '~/hooks/useViewList'
import { getAreaCache } from '~/utils'
import { businessEnableApi, businessListApi } from '~/api/business'

const router = useRouter()

const areaTree = ref([])
async function getAreaTree() {
  const data = await getAreaCache()
  areaTree.value = data
}
getAreaTree()

const saveRef = ref()
const accountSetRef = ref()

const formRef = ref<FormInstance>()

const viewList = useViewList({
  dataListApi: businessListApi,
})

const schema = computed<FormSchema[]>(() => [
  {
    field: 'businessId',
    component: 'Input',
    label: '商家ID',
    componentProps: {
      placeholder: '商家ID',
      maxlength: 19,
      showWordLimit: false,
      // 限制id只能输入数字
      formatter: (val: any) => {
        const value = val.replace(/[^\d]/g, '')
        viewList.dataForm.businessId = value
        return value
      },
    },
  },
  {
    field: 'businessName',
    component: 'Input',
    label: '商家名称',
    componentProps: {
      placeholder: '商家名称',
    },
  },
  {
    field: 'province,city,area',
    component: 'Cascader',
    label: '所在地区',
    componentProps: {
      options: areaTree.value,
      props: {
        label: 'areaName',
        value: 'areaName',
        // checkStrictly: true,
      },
      placeholder: '所在地区 (可搜索)',
      filterable: true,
      clearable: true,
      onChange: () => {
        viewList.getDataList()
      },
    },
  },
  {
    field: 'startCreateDate,endCreateDate',
    component: 'DatePicker',
    label: '创建时间',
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
  {
    component: 'Button',
    componentProps: {
      name: '新增',
      type: 'primary',
      plain: true,
      onClick: () => {
        saveRef.value.show({})
        // formRef.value?.resetFields()

        // viewList.getDataList()
      },
    },
  },
])

const columns: TableColumn[] = [
  {
    field: 'businessId',
    label: '商家ID',
  },
  {
    field: 'businessName',
    label: '商家名称',
  },
  {
    field: 'province',
    label: '所在地区',
    slots: {
      default: ({ row }) => {
        return (
          <>
            { row.province ? `${row.province}/${row.city}/${row.area}` : '' }
          </>
        )
      },
    },
  },
  {
    field: 'address',
    label: '详细地址',
    slots: {
      default: ({ row }) => {
        return (
          <>
            {row.pointAddress && `${row.pointAddress}${row.pointDetailAddress}`}
            {row.address}
          </>
        )
      },
    },
  },
  {
    field: 'isEnable',
    label: '启用/禁用',
    slots: { default: ({ row }) => {
      return (
        <ElSwitch
          modelValue={row.isEnable}
          activeValue={1}
          inactiveValue={0}
          onClick={() => businessEnableChange({ businessId: row.businessId, isEnable: +!row.isEnable })}
        >
        </ElSwitch>
      )
    } },
  },
  {
    field: 'createDate',
    label: '创建时间',
  },
  {
    label: '操作',
    fixed: 'right',
    actions: [
      {
        name: '详情',
        onClick: ({ row }) => {
          router.push({ name: 'BusinessInfo', query: { id: row.businessId } })
        },
      },
    ],
  },
]

async function businessSaveSuccess(businessId) {
  viewList.getDataList()

  await ElMessageBox.confirm('商家单位创建成功，请通过账号列表为商家添加主账号。', '提示', {
    confirmButtonText: '立即添加',
    cancelButtonText: '稍后添加',
  })

  accountSetRef.value.show({ businessId })
}

async function businessEnableChange(data) {
  await businessEnableApi(data)
  ElMessage.success('操作成功')
  viewList.query()
}

viewList.query()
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
      :data="viewList.dataList"
      :total="viewList.total"
      :columns="columns"
      align="center"
      show-overflow-tooltip
    />
  </ContentWrap>

  <!-- 新增商家 -->
  <BusinessSave
    ref="saveRef"
    @success="businessSaveSuccess"
  />

  <!-- 新增主账号 -->
  <AccountSet ref="accountSetRef" @success="router.push({ name: 'BusinessAccount' })" />
</template>

<style scoped>

</style>
