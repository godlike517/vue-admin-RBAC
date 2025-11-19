<script setup lang="ts">
import { ElMessageBox, type FormInstance } from 'element-plus'
import { clone } from 'xe-utils'
import type { AreaListTree } from '~/api/area'
import { areaDelApi, areaSaveApi } from '~/api/area'
import BmDrawer from '~/components/BmDrawer'
import type { FormSchema } from '~/components/BmForm'
import BmForm from '~/components/BmForm'
import type { TableColumn } from '~/components/BmTable'
import BmTable from '~/components/BmTable'
import { getAreaCache, getFormRules } from '~/utils'

const visible = ref(false)

const formRef = ref<FormInstance>()

const model = ref({
  parentId: '0',
  areaName: '',
  areaId: '',
  sort: 0,
})

async function submit() {
  try {
    await formRef.value?.validate()

    await areaSaveApi(unref(model))

    ElMessage.success('操作成功')

    visible.value = false

    getAreaList()
  }
  catch (error) {

  }
}

function onClosed() {
  formRef.value?.resetFields()
}

const areaList = ref<AreaListTree[]>([])

const dataList = ref<AreaListTree[]>([])

async function load(row: AreaListTree, treeNode, resolve) {
  if (row.parentId === '0') {
    const value = areaList.value[dataList.value.indexOf(row)]
      ?.children?.map(_ => ({ ..._, hasChildren: !!_.children?.length, children: null })) ?? []

    resolve(value)
  }
  else {
    const index = areaList.value.findIndex(_ => _.areaId === row.parentId)

    const value = areaList.value[index]
      .children?.find(_ => _.areaId === row.areaId)
      ?.children?.map(_ => ({ ..._, hasChildren: false, children: null })) ?? []

    resolve(value)
  }
}

const schema = computed<FormSchema[] >(() => [
  {
    field: 'parentId',
    label: '上级',
    component: 'Cascader',
    componentProps: {
      showAllLevels:false,
      options: areaList.value,
      placeholder: '请输入上级',
      props: {
        label: 'areaName',
        value: 'areaId',
        checkStrictly: true,
      },
    },
  },
  {
    field: 'areaName',
    label: '区域',
    component: 'Input',
    formItemProps: {
      rules: getFormRules(['required']),
    },
    componentProps: {
      placeholder: '请输入区域',
      maxlength: 20,
    },

  },
  {
    field: 'areaId',
    label: '编码',
    component: 'Input',
    formItemProps: {
      rules: getFormRules(['required']),
    },
    componentProps: {
      placeholder: '请输入编码',
      maxlength: 50,
    },

  },
  {
    field: 'sort',
    label: '排序',
    component: 'InputNumber',
    formItemProps: {
      rules: getFormRules(['required']),
    },
    componentProps: {
      placeholder: '请输入排序',
      max: 999999999,
      min: 0,
    },
  },
])

const columns: TableColumn[] = [
  {
    field: 'areaName',
    label: '区域',

  },
  {
    field: 'areaId',
    label: '编码',

  },
  {
    field: 'sort',
    label: '排序',
  },
  {
    label: '操作',
    fixed: 'right',
    width: 200,
    align: 'center',
    buttonList: [
      {
        name: '编辑',
        onClick: ({ row }) => {
          model.value = clone(row as any, true)
          visible.value = true
        },
      },
      {
        name: '删除',
        onClick: async ({ row }) => {
          try {
            await ElMessageBox.confirm('地区删除后将无法恢复，存在子地区时子地区会同步被删除，确认删除地区？', '提示', { type: 'warning', confirmButtonText:'确认' })
            await areaDelApi({ areaId: row.areaId })
            ElMessage.success('操作成功')

            getAreaList()
          }
          catch (error) {

          }
        },
      },
      {
        name: '新增子级',
        onClick: async ({ row }) => {
          model.value.parentId = row.areaId
          visible.value = true
        },
      },
    ],
  },
]

async function getAreaList() {
  const data = await getAreaCache(false)

  areaList.value = data
  dataList.value = []
  dataList.value = data.map(_ => ({ ..._, hasChildren: true, children: null }))
}
getAreaList()
</script>

<template>
  <ContentWrap>
    <div class="flex justify-end">
      <BmButton type="primary" @click="visible = true">
        新增
      </BmButton>
    </div>
    <BmTable
      :data="dataList"
      :columns="columns"
      row-key="areaId"
      lazy
      :load="load"
    />
  </ContentWrap>

  <BmDrawer
    v-model="visible"
    title="地区新增/修改"
    @closed="onClosed"
    @cancel="visible = false"
    @confirm="submit()"
  >
    <BmForm
      ref="formRef"
      v-model="model"
      :schema="schema"
      label-position="top"
    />
  </BmDrawer>
</template>

<style scoped>

</style>
