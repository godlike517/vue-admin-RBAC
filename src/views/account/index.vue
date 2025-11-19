<script setup lang="tsx">
import { ElSwitch } from 'element-plus'

import AccountSave from './AccountSave.vue'
import AccountAssignBusiness from './AccountAssignBusiness.vue'
import BmTable from '~/components/BmTable'
import type { TableColumn } from '~/components/BmTable'
import { useViewList } from '~/hooks/useViewList'
import { accountEnableApi, accountListApi } from '~/api/account'
import BmButtonVue from '~/components/BmButton.vue'
import SelectBusiness from '~/components/SelectBusiness.vue'
import type { FormSchema } from '~/components/BmForm'
import BmForm from '~/components/BmForm'

const viewList = useViewList({
  dataListApi: accountListApi,
})

const selectBusinessRef = ref()

const saveRef = ref()
const accountAssignBusinessRef = ref()

function saveHandler(id: string) {
  saveRef.value.show({ id })
}

// 账户启用
async function accountEnableChange(data) {
  await accountEnableApi(data)

  ElMessage.success('操作成功')

  viewList.query()
}

const formRef = ref()

const schema: FormSchema[] = [
  {
    label: '用户ID',
    field: 'manageId',
    component: 'Input',
    componentProps: {
      placeholder: '请输入用户ID',
      maxlength: 19,
      showWordLimit:false,
      // 限制id只能输入数字
      formatter: (val:any) =>{
        const value = val.replace(/[^\d]/g, '')
        viewList.dataForm.manageId = value
        return value
      },
    },
  },
  {
    label: '账号',
    field: 'account',
    component: 'Input',
    componentProps: {
      placeholder: '请输入账号',
    },
  },
  {
    label: '姓名',
    field: 'name',
    component: 'Input',
    componentProps: {
      placeholder: '请输入姓名',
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

]

const columns: TableColumn[] = [
  {
    field: 'manageId',
    label: '用户ID',
    minWidth: 200,
  },
  {
    field: 'account',
    label: '账号',
    minWidth: 140,
  },
  {
    field: 'name',
    label: '姓名',
    minWidth: 140,
  },
  {
    field: 'deptList',
    label: '所属部门',
    minWidth: 140,
    formatter: (row, column, cellValue) => {
      return cellValue.map(_ => _.name).join(',')
    },
  },
  {
    field: 'roleList',
    label: '角色',
    minWidth: 120,
    formatter: (row, column, cellValue) => {
      return cellValue.map(_ => _.name).join(',')
    },
  },
  {
    field: 'account',
    label: '已分配商家',
    showOverflowTooltip: false,
    minWidth: 200,
    slots: { default: ({ row }) => {
      return (
        <div class="flex-center gap-1">
          <span>{`已分配${0}个商家`}</span>
          <BmButtonVue
            link
            type="primary"
            onClick={() => {
              accountAssignBusinessRef.value.show({ id: row.manageId })
            }}
          >
            查看
          </BmButtonVue>
        </div>
      )
    } },
  },
  {
    field: 'account',
    label: '启用/禁用',
    minWidth: 120,
    slots: { default: ({ row }) => {
      return (
        <ElSwitch
          modelValue={row.isEnable}
          activeValue={1}
          inactiveValue={0}
          onClick={() => accountEnableChange({ manageId: row.manageId, isEnable: +!row.isEnable })}
        >
        </ElSwitch>

      )
    } },
  },
  {
    label: '操作',
    width: 160,
    fixed: 'right',
    actions: [
      {
        name: '修改',
        onClick: ({ row }) => {
          saveHandler(row.manageId)
        },
      },
      // {
      //   name: '分配商家',
      //   onClick: ({ row }) => {

      //   },
      // },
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
      :loading="viewList.loading"
      :total="viewList.total"
      :columns="columns"
      :data="viewList.dataList"
      align="center"
      show-overflow-tooltip
    />
  </ContentWrap>

  <AccountSave ref="saveRef" @success="viewList.query" />
  <AccountAssignBusiness ref="accountAssignBusinessRef" />
  <SelectBusiness ref="selectBusinessRef" />
</template>

<style scoped>

</style>
