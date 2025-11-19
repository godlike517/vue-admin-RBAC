<script setup lang="tsx">
import type { CascaderOption, FormInstance } from 'element-plus'
import { clone } from 'xe-utils'
import type { PropType } from 'vue'

import type { DeptListAll } from '~/api/dept'
import { deptSaveApi } from '~/api/dept'
import BmDrawer from '~/components/BmDrawer'
import BmForm from '~/components/BmForm'
import type { FormSchema } from '~/components/BmForm'

import { getFormRules } from '~/utils'

const props = defineProps({
  deptList: {
    type: Array as PropType<DeptListAll[]>,
    default: () => [],
  },
})

const emit = defineEmits(['success'])

const visible = ref(false)

const formRef = ref<FormInstance>()

function defaultModel() {
  return {
    parentId: null,
    name: '',
    sort: 0,
  }
}

const model = ref(defaultModel())

async function submit() {
  try {
    await formRef.value?.validate()

    await deptSaveApi(model.value)

    ElMessage.success('操作成功')

    visible.value = false

    emit('success')
  }
  catch (error) {
    console.error(error)
  }
}

const schema = computed<FormSchema[]>(() => [
  {
    field: 'name',
    label: '部门名称',
    formItemProps: {
      rules: getFormRules(['required']),
    },
    component: 'Input',
    componentProps: {
      placeholder: '请输入部门名称',
      maxlength: 50,
      showWordLimit: true,
    },
  },
  {
    field: 'parentId',
    label: '上级部门',
    component: 'Cascader',
    componentProps: {
      options: props.deptList as unknown as CascaderOption[],
      props: {
        label: 'name',
        value: 'deptId',
        checkStrictly: true,
        emitPath: false,
      },
      placeholder: '请选择 (可搜索)',
      clearable: true,
      filterable: true,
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
      precision: 0,
      valueOnClear: 0,
      max: 999999999,
      min: 0,
    },
  },
])

function getInfo(data) {
  model.value = clone(data, true)
}

function show(data) {
  visible.value = true

  // 编辑时回显数据
  if (data?.deptId)
    getInfo(data)

  // 子项新增时，回显父级部门名称
  else if (data?.parentId && Number(data?.parentId) !== 0)
    model.value.parentId = data.parentId || 0
}

function openHandler() {}

function closedHandler() {
  formRef.value?.resetFields()
  model.value = defaultModel()
}

defineExpose({
  show,
})
</script>

<template>
  <BmDrawer
    v-model="visible"
    title="新增/修改部门"
    @open="openHandler"
    @closed="closedHandler"
    @cancel="visible = false"
    @confirm="submit()"
  >
    <div>
      <BmForm
        ref="formRef"
        v-model="model"
        :schema="schema"
        label-width="120px"
      />
    </div>
  </BmDrawer>
</template>

<style scoped>

</style>
