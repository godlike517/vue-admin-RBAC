<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import BmDialog from '~/components/BmDialog'
import type { FormSchema } from '~/components/BmForm'
import BmForm from '~/components/BmForm'
import type { TableColumn } from '~/components/BmTable'
import BmTable from '~/components/BmTable'
import { useViewList } from '~/hooks/useViewList'

const visible = ref(false)

const formRef = ref<FormInstance>()

const viewList = useViewList({

})

const schema: FormSchema[] = [
  {
    field: 'name',
    component: 'Input',
    componentProps: {
      placeholder: '商家ID/商家名称',
      maxlength: 500,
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
    field: 'account',
    label: '商家ID',
  },
  {
    field: 'account',
    label: '商家名称',
  },
  {
    field: 'account',
    label: '联系人',
  },
  {
    field: 'account',
    label: '联系方式',
  },

]

function show() {
  visible.value = true
}

defineExpose({
  show,
})
</script>

<template>
  <BmDialog
    v-model="visible"
    title="已分配商家"
    :show-confirm-button="false"
    cancel-button-text="关闭"
    @cancel="() => visible = false"
  >
    <BmForm
      ref="formRef"
      v-model="viewList.dataForm"
      :schema="schema"
      inline
    />

    <BmTable
      v-model:current-page="viewList.page"
      :loading="viewList.loading"
      :total="viewList.total"
      :columns="columns"
      :data="viewList.dataList"
      align="center"
      show-overflow-tooltip
    />
  </BmDialog>
</template>

<style scoped>

</style>
