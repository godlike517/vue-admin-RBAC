<script setup lang="tsx">
import { ElSwitch, ElTag } from 'element-plus'
import AccountSet from '../components/AccountSet.vue'
import ShowBindBusinessList from './ShowBindBusinessList.vue'
import BmTable from '~/components/BmTable'
import type { FormSchema } from '~/components/BmForm'
import BmForm from '~/components/BmForm'
import type { TableColumn } from '~/components/BmTable'
import { useViewList } from '~/hooks/useViewList'
import { businessAccountEnableApi, businessAccountListApi } from '~/api/business'

const viewList = useViewList({
  dataListApi: businessAccountListApi,
})

const router = useRouter()

const saveRef = ref()
const formRef = ref()
const showBindBusinessListRef = ref()

// 账户启用
async function accountEnableChange(data) {
  await businessAccountEnableApi(data)

  ElMessage.success('操作成功')

  viewList.query()
}

const schema = computed<FormSchema[]>(() => [
  {
    field: 'businessAccountId',
    component: 'Input',
    label: '账号ID',
    componentProps: {
      placeholder: '账号ID',
      maxlength: 19,
      showWordLimit: false,
      // 限制id只能输入数字
      formatter: (val: any) => {
        const value = val.replace(/[^\d]/g, '')
        viewList.dataForm.businessAccountId = value
        return value
      },
    },
  },
  {
    field: 'businessAccountKey',
    component: 'Input',
    label: '用户信息',
    componentProps: {
      placeholder: '登录账号/姓名/手机号',
    },
  },
  {
    field: 'businessName',
    component: 'Input',
    label: '所属商家',
    componentProps: {
      placeholder: '商家名称',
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
        saveRef.value.show()
      },
    },
  },
])

const columns: TableColumn[] = [
  {
    field: 'businessAccountId',
    label: '账号ID',
  },
  {
    field: 'mobile',
    label: '登录账号',
    width: 190,
    slots: {
      default: ({ row }) => {
        if (row.mobile) {
          let mainSet: any = null
          // 是否显示主账号标签
          if (row.isMain)
            mainSet = <ElTag class="mx-1" size="small">主账号</ElTag>

          return (
            <span>
              {row.mobile}
              {mainSet}
            </span>
          )
        }
        else { return <span>-</span> }
      },
    },
  },
  {
    field: 'name',
    label: '姓名',
  },
  {
    field: 'mobile',
    label: '手机号',
  },
  {
    field: 'createDate',
    label: '创建时间',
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
          onClick={() => accountEnableChange({ businessAccountId: row.businessAccountId, isEnable: +!row.isEnable })}
        >
        </ElSwitch>
      )
    } },
  },
  {
    label: '操作',
    width: 160,
    buttonList: [
      {
        name: '详情',
        onClick: ({ row }) => {
          router.push({ name: 'BusinessAccountInfo', query: { id: row.businessAccountId } })
        },
      },
      {
        name: '绑定商家',
        onClick: ({ row }) => {
          showBindBusinessListRef.value.show(row)
        },
      },
    ],
  },
]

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

  <AccountSet ref="saveRef" @success="viewList.query" />

  <!-- 查看账号绑定商家 -->
  <ShowBindBusinessList ref="showBindBusinessListRef" />
</template>

<style scoped>

</style>
