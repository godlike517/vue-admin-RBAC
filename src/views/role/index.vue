<script setup lang="tsx">
import { ElMessageBox, ElTag } from 'element-plus'
import RoleSave from './RoleSave.vue'
import { roleDelApi, roleListApi } from '~/api/role'

import type { TableColumn } from '~/components/BmTable'
import BmTable from '~/components/BmTable'
import { useViewList } from '~/hooks/useViewList'
import type { FormSchema } from '~/components/BmForm'
import BmForm from '~/components/BmForm'
import { formatDateMinute } from '~/utils/format'

const ID_KEY = 'roleId'

const saveRef = ref()
const formRef = ref()

const viewList = useViewList({
  dataListApi: roleListApi,
})

const schema: FormSchema[] = [
  {
    label: '角色名称',
    field: 'name',
    component: 'Input',
    componentProps: {
      placeholder: '请输入角色名称',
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
    field: 'createDate',
    label: '创建时间',
    sortable: 'custom',
    formatter: (_, __, value) => formatDateMinute(value),
  },
  {
    field: 'name',
    label: '角色名称',
    slots: {
      default: ({ row }) => {
        if (row.name) {
          let mainSet: any = null
          // 是否显示主账号标签
          if (row.isDefault)
            mainSet = <ElTag class="mx-1" size="small">默认</ElTag>

          return (
            <span>
              {row.name}
              {mainSet}
            </span>
          )
        }
        else { return <span>-</span> }
      },
    },
  },
  // {
  //   field: 'tag',
  //   label: '角色标识',

  // },
  {

    field: 'remark',
    label: '备注',
  },
  {
    field: 'createName',
    label: '创建人',
    slots: {
      default: ({ row }) => {
        if (row.createName || row.createMobile) {
          return (
            <span>
              {row.createName || '-'}
              /
              {row.createMobile || '-'}
            </span>
          )
        }
        else { return <span>-</span> }
      },
    },
  },
  {
    label: '操作',
    actions: [
      {
        name: '修改',
        onClick: ({ row }) => {
          saveRef.value?.show({ id: row[ID_KEY] })
        },
      },
      {
        if: ({ row }) => !row.isDefault,
        name: '删除',
        onClick: async ({ row }) => {
          try {
            await ElMessageBox.confirm('确认要删除吗？', '提示', { type: 'warning', confirmButtonText: '确认' })

            await roleDelApi({ [ID_KEY]: row[ID_KEY] })

            viewList.query()

            ElMessage.success('操作成功')
          }
          catch (error) {
            console.error((error))
          }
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
      :columns="columns"
      :loading="viewList.loading"
      :data="viewList.dataList"
      :total="viewList.total"
      show-overflow-tooltip
      @sort-change="viewList.dataListSortChangeHandler"
    />
  </ContentWrap>

  <RoleSave
    ref="saveRef"
    @success="viewList.query()"
  />
</template>

<style scoped>

</style>
