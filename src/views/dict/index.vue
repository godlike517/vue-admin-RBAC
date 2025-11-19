<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import DictSave from './DictSave.vue'
import { dictCategoryDelApi, dictCategoryListApi } from '~/api/dict'
import type { FormSchema } from '~/components/BmForm'
import BmForm from '~/components/BmForm'
import type { TableColumn } from '~/components/BmTable'
import BmTable from '~/components/BmTable'
import { useViewList } from '~/hooks/useViewList'

const saveRef = ref()

const formRef = ref<FormInstance>()

const viewList = useViewList({
  dataListApi: dictCategoryListApi,

})

const schema: FormSchema[] = [
  {
    label: '字典名称',
    field: 'name',
    component: 'Input',
    componentProps: {
      placeholder: '请输入字典名称',
    },
  },
  {
    label: '字典类型',
    field: 'type',
    component: 'Input',
    componentProps: {
      placeholder: '请输入字典类型',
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
    label: '字典名称',
    field: 'name',

  },
  {
    label: '字典类型',
    field: 'type',
  },
  {
    label: '排序',
    field: 'sort',
  },
  {
    label: '备注',
    field: 'remark',

  },
  {
    label: '操作',
    fixed: 'right',
    actions: [
      {
        name: '配置',
        onClick: ({ row }) => {
          saveRef.value.show({ data: row })
        },
      },
      {
        name: '删除',
        onClick: async ({ row }) => {
          await dictCategoryDelApi([row.dictCategoryId])

          ElMessage.success('操作成功')

          viewList.query()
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
    />
  </ContentWrap>

  <DictSave
    ref="saveRef"
    @success="viewList.query"
  />
</template>

<style scoped>

</style>
