<script setup lang="tsx">
import type { FormInstance } from 'element-plus'
import { permissionInfoApi, permissionSaveApi } from '~/api/permission'
import { businessPermissionInfoApi, businessPermissionSaveApi } from '~/api/business'
import BmForm from '~/components/BmForm'
import type { FormSchema } from '~/components/BmForm'
import { permissionRequestFormat, permissionResponseFormat } from '~/store/permission'

import { getFormRules } from '~/utils'
import BmSwitchChecked from '~/components/BmSwitchChecked.vue'
import HelpTip from '~/components/HelpTip.vue'

const props = defineProps<{
  permissionList: []
  permissionType: string
}>()

const emit = defineEmits(['success'])

const visible = ref(false)

const formRef = ref<FormInstance>()

const model = ref<any>({
  parentId: '0',
  type: 10,
  path: '',
  component: '',
  name: '',
  redirect: '',
  tag: '',
  apiTag: '',
  sort: 0,
  json: '',
  isApplyAll: 1,
  meta: {
    title: '',
    hidden: false,
    alwaysShow: false,
  },
})

const isShowApplyAll = ref(false)

// 确认
async function submit() {
  try {
    await formRef.value?.validate()

    if (props.permissionType === '10')
      await permissionSaveApi(permissionRequestFormat(unref(model), 'permissionId'))
    else
      await businessPermissionSaveApi(permissionRequestFormat(unref(model), 'businessPermissionId'))

    ElMessage.success('操作成功')

    visible.value = false

    emit('success')
  }
  catch (error) {
    console.error(error)
  }
}

// 表单
const schema = computed<FormSchema[]>(() => {
  const menuSchema: FormSchema[] = [
    {
      field: 'path',
      label: '路由',
      component: 'Input',
    },
    {
      field: 'component',
      label: '组件',
      formItemProps: {
        rules: getFormRules(['required']),
      },
      component: 'Input',
    },
    {
      field: 'name',
      label: '路由名称',
      formItemProps: {
        rules: getFormRules(['required']),
      },
      component: 'Input',
    },
    {
      field: 'redirect',
      label: '重定向',
      component: 'Input',
    },

    // meta
    {
      field: 'meta.hidden',
      label: '隐藏菜单',
      colProps: { span: 6 },
      component: 'Switch',
    },
    {
      field: 'meta.alwaysShow',
      label: '始终显示菜单',
      colProps: { span: 6 },
      component: 'Switch',
    },
    {
      field: 'meta.hideBreadcrumb',
      label: '隐藏面包屑',
      colProps: { span: 6 },
      component: 'Switch',
    },
    {
      field: 'meta.icon',
      label: '菜单图标',
      component: 'Input',
    },
  ]

  return [
    {
      field: 'type',
      label: '类型',
      component: 'Radio',
      componentProps: {
        options: [
          { label: '菜单', value: 10 },
          { label: '按钮', value: 20 },
        ],
        type: 'button',
        onChange: () => {
          model.value = {
            ...model.value,
            path: '',
            component: '',
            name: '',
            redirect: '',
            tag: '',
            apiTag: '',
            sort: 0,
            meta: {
              title: '',
              hidden: false,
              alwaysShow: false,
            },
          }
        },
      },
    },
    {
      if: () => props.permissionType !== '10',
      field: 'isSystem',
      label: '是否系统菜单',
      component: 'Radio',
      componentProps: {
        options: [
          { label: '是', value: 1 },
          { label: '否', value: 0 },
        ],
        type: 'button',
        onChange: (val) => {
          if (val) {
            model.value.isInit = 1
            model.value.isApplyAll = 1
          }
          else {
            model.value.isInit = 0
            model.value.isApplyAll = 0
          }
        },
      },
    },
    {
      if: () => (props.permissionType !== '10' && !model.value.isSystem),
      field: 'isInit',
      label: '是否初始菜单',
      component: 'Radio',
      componentProps: {
        options: [
          { label: '是', value: 1 },
          { label: '否', value: 0 },
        ],
        type: 'button',
      },
    },
    {
      if: () => (props.permissionType !== '10' && isShowApplyAll.value && !model.value.isSystem),
      field: 'isApplyAll',
      component: () => {
        return (
          <div class="flex-center gap-1">
            <BmSwitchChecked
              v-model={model.value.isApplyAll}
              activeValue={1}
              inactiveValue={0}
              text="应用至全部客户"
            />
            <HelpTip content="勾选后菜单内容将应用至客户端已存在的账号中" />
          </div>
        )
      },

    },
    {
      field: 'parentId',
      label: '上级菜单',
      component: 'Cascader',
      componentProps: {
        options: props.permissionList,
        props: {
          label: 'title',
          value: `${props.permissionType === '10' ? 'permissionId' : 'businessPermissionId'}`,
          checkStrictly: true,
          emitPath: false,
        },
        clearable: true,
      },
    },
    {
      field: 'meta.title',
      label: '标题',
      formItemProps: {
        rules: getFormRules(['required']),
      },
      component: 'Input',
    },

    ...(model.value.type === 10 ? menuSchema : []),

    {
      field: 'tag',
      label: '权限标识',
      component: 'Input',
    },
    {
      field: 'apiTag',
      label: '接口标识',
      component: 'Input',
    },
    {
      field: 'sort',
      label: '排序',
      component: 'InputNumber',
      componentProps: {
        precision: 0,
        valueOnClear: 0,
        placeholder: '请输入排序',
        max: 999999999,
        min: 0,
      },
    },

  ]
})

// 获取权限信息并回显
async function getInfo(id: string) {
  let res: any = {}
  if (props.permissionType === '10')
    res = await permissionInfoApi({ permissionId: id })
  else
    res = await businessPermissionInfoApi({ businessPermissionId: id })

  const { data } = res
  model.value = permissionResponseFormat(data, (props.permissionType === '10' ? 'permissionId' : 'businessPermissionId'))
}

// 初始化
function show(config: Recordable = {}) {
  if (config.id) {
    getInfo(config.id)

    // 当为修改时，隐藏应用至全部客户复选框按钮
    isShowApplyAll.value = false
  }
  else {
    // 给商家端权限参数赋值
    if (props.permissionType === '20') {
      model.value.isSystem = 0
      model.value.isInit = 0
    }

    // 当为新增时，显示应用至全部客户复选框按钮
    if (props.permissionType !== '10')
      isShowApplyAll.value = true

    if (config.parentId)
      model.value.parentId = config.parentId
  }

  visible.value = true
}

function openHandler() {}

function closedHandler() {
  formRef.value?.resetFields()
  delete model.value.permissionId
  delete model.value.businessPermissionId
  // delete model.value.isSystem
  // delete model.value.isInit
  // delete model.value.isApplyAll
}

defineExpose({
  show,
})
</script>

<template>
  <ElDrawer
    v-model="visible"
    title="新增/修改菜单"
    size="800px"
    @open="openHandler"
    @closed="closedHandler"
  >
    <div>
      <BmForm
        ref="formRef"
        v-model="model"
        :schema="schema"
        label-width="120px"
        layout
      />
    </div>

    <template #footer>
      <ElButton @click="visible = false">
        取消
      </ElButton>
      <ElButton type="primary" @click="submit()">
        确认
      </ElButton>
    </template>
  </ElDrawer>
</template>

<style scoped>

</style>
