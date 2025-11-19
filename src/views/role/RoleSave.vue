<script setup lang="tsx">
import { ElTag, type FormInstance } from 'element-plus'
import { permissionListAllApi } from '~/api/permission'

import { roleInfoApi, roleSaveApi } from '~/api/role'
import BmDrawer from '~/components/BmDrawer'
import BmForm from '~/components/BmForm'
import type { FormSchema } from '~/components/BmForm'
import BmCollapseTree from '~/components/BmCollapseTree/index.vue'
import { useViewList } from '~/hooks/useViewList'
import { getDictItem, getFormRules } from '~/utils'

const emit = defineEmits(['success'])

const ID_KEY = 'roleId'

const visible = ref(false)

const formRef = ref<FormInstance>()

const model = ref<Recordable>({
  name: '',
  tag: '',
  remark: '',
  permissionIds: [],
})

async function submit() {
  try {
    await formRef.value?.validate()

    await roleSaveApi(model.value)

    ElMessage.success('操作成功')

    visible.value = false

    emit('success')
  }
  catch (error) {
    console.error(error)
  }
}

const viewList = useViewList({
  dataListApi: permissionListAllApi,
  dataListIsPage: false,
})
viewList.query()

const schema = computed<FormSchema[]>(() => [
  {
    field: 'name',
    label: '角色名称',
    formItemProps: {
      rules: getFormRules(['required']),
    },
    component: 'Input',
    componentProps: {
      maxlength: 20,
      placeholder: '请输入角色名称',
      disabled: !!model.value.isDefault,
      showWordLimit: true,
    },
  },
  // {
  //   field: 'tag',
  //   label: '角色标识',
  //   formItemProps: {
  //     rules: getFormRules(['required']),
  //   },
  //   component: 'Input',
  //   componentProps: {
  //     maxlength: 200,
  //     showWordLimit: true,
  //     placeholder: '请输入角色标识',
  //   },
  // },
  {
    field: 'remark',
    label: '备注',
    component: 'Input',
    componentProps: {
      type: 'textarea',
      placeholder: '请输入备注',
      maxlength: 500,
      showWordLimit: true,
    },
  },

  {
    field: 'permissionIds',
    label: '角色权限',
    component: BmCollapseTree,
    componentProps: {
      options: viewList.dataList,
      props: {
        label: 'title',
        value: 'permissionId',
      },
      defaultExpandAll: true,
      class: 'w-full',
      slots: { default: ({ data }) => {
        return (
          <div class="flex-center gap-2">
            <div>{data.title}</div>
            <ElTag disableTransitions size="small" type={data.type === 10 ? 'primary' : 'info'}>{getDictItem('PERMISSION_TYPE')[data.type]?.label}</ElTag>
          </div>
        )
      } },
    },
  },
])

async function getInfo(id: string) {
  const { data } = await roleInfoApi({ [ID_KEY]: id })

  model.value = data
}

function show(data: any = {}) {
  visible.value = true

  if (data.id)
    getInfo(data.id)
}

function closedHandler() {
  formRef.value?.resetFields()
  model.value[ID_KEY] = ''
}

defineExpose({
  show,
})
</script>

<template>
  <BmDrawer
    v-model="visible"
    title="新增/修改"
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
