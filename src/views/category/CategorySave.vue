<script setup lang="tsx">
import type { FormSchema } from '~/components/BmForm'
import BmForm from '~/components/BmForm'
import { serviceCategorySaveApi } from '~/api/service'
import { getFormRules } from '~/utils'

const emit = defineEmits(['success'])

const visible = ref(false)

const formRef = ref()

const model = ref<any>({
  parentId: '',
  categoryName: '',
  isEnableDisable: true,
})

// 品类等级名称
const level = ref(0)

// 表单
const schema = computed<FormSchema[]>(() => [
  {
    field: 'categoryName',
    component: 'Input',
    label: '品类名称',
    formItemProps: {
      labelWidth: 80,
      rules: getFormRules(['required']),
    },
    componentProps: {
      placeholder: `请输入${level.value ? '二级' : '一级'}品类名称`,
      maxlength: 20,
      clearable: true,
    },
  },
  {
    field: 'isEnableDisable',
    component: 'Switch',
    label: '启用/禁用',
    formItemProps: {
      labelWidth: 80,
    },
  },
])

// 提交表单
async function submit() {
  try {
    await formRef.value?.validate()

    console.log('model: ', model.value)
    model.value.isEnable = model.value.isEnableDisable ? 1 : 0

    await serviceCategorySaveApi(unref(model))

    ElMessage.success('操作成功')
    visible.value = false

    emit('success', level.value)
  }
  catch (error) {}
}

// 清空表单内容
function closedHandler() {
  formRef.value?.resetFields()
  model.value.parentId = ''
  model.value.categoryName = ''
  model.value.isEnableDisable = true
  delete model.value.categoryId
  console.log(model.value)
}

// 初始化表单
function show(data) {
  console.log('data: ', data)
  const { categoryId, categoryName, isEnable, parentId } = data.info
  // 编辑时回显信息
  if (data.info.categoryId) {
    model.value.categoryName = categoryName
    model.value.isEnableDisable = !!isEnable
    model.value.categoryId = categoryId
  }

  model.value.parentId = parentId
  level.value = data.level

  visible.value = true
}

defineExpose({
  show,
})
</script>

<template>
  <ElDialog
    v-model="visible"
    :title="`${model.categoryId ? '编辑' : '新增'}${level ? '二级分类' : '一级分类'}`"
    width="620px"
    @closed="closedHandler"
  >
    <BmForm
      ref="formRef"
      v-model="model"
      class="m-b-4 m-t-2"
      :schema="schema"
    />

    <template #footer>
      <div class="dialog-footer">
        <el-button @click="visible = false">
          取消
        </el-button>
        <el-button type="primary" @click="submit">
          确认
        </el-button>
      </div>
    </template>
  </ElDialog>
</template>

<style scoped>
</style>
