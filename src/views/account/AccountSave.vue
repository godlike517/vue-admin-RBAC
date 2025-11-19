<script setup lang="tsx">
import { ElMessageBox, type FormInstance } from 'element-plus'

// import { useClipboard } from '@vueuse/core'
import BmForm from '~/components/BmForm'
import BmUpload from '~/components/BmUpload.vue'
import type { FormSchema } from '~/components/BmForm'
import SelectPagination from '~/components/SelectPagination.vue'
import { copyText, generatePassword, getFormRules } from '~/utils'

import { accountInfoApi, accountPwdResetApi, accountSaveApi } from '~/api/account'

import type { RoleList } from '~/api/role'
import { roleListApi } from '~/api/role'
import BmDrawer from '~/components/BmDrawer'
import { useApiList } from '~/hooks/useApiList'
import type { DeptListAll } from '~/api/dept'
import { deptListAllApi } from '~/api/dept'
import type { ManageInfo } from '~/api/manage'

const emit = defineEmits(['success'])

const deptList = useApiList<DeptListAll>(deptListAllApi)
const roleList = useApiList<RoleList>(roleListApi, {}, { immediate: false })

const visible = ref(false)

const formRef = ref<FormInstance>()

const model = ref<Partial<ManageInfo> & Recordable>({})

async function submit() {
  try {
    await formRef.value?.validate()

    await accountSaveApi(model.value)

    ElMessage.success('操作成功')

    visible.value = false

    emit('success')
  }
  catch (error) {
    console.error(error)
  }
}

// 重置密码
async function resetPassword() {
  const newPassword = generatePassword()

  const body = {
    manageId: model.value.manageId,
    newPassword,
  }

  try {
    await accountPwdResetApi(body)

    await ElMessageBox.alert(newPassword, '重置密码', {
      confirmButtonText: '复制密码',
    })

    copyText(newPassword, () => {
      ElMessage.success('复制成功')
    })

    // await useClipboard().copy(newPassword)

    // ElMessage.success('复制成功')
  }
  catch (error) {

  }
}

const schema = computed<FormSchema[]>(() => [
  {
    field: 'headUrl',
    label: '头像',
    component: BmUpload,
    componentProps: {
      accept: '.jpg',
    },
  },
  {
    field: 'account',
    label: '账号',
    formItemProps: {
      rules: getFormRules(['required', 'mobile']),
    },
    component: 'Input',
    componentProps: {
      maxlength: 11,
      placeholder: '请输入手机号',
      showWordLimit: true,
    },
  },
  {
    field: 'name',
    label: '姓名',
    formItemProps: {
      rules: getFormRules(['required']),
    },
    component: 'Input',
    componentProps: {
      maxlength: 20,
      placeholder: '请输入真实姓名',
      showWordLimit: true,
    },
  },
  {
    if: () => !model.value.manageId,
    label: '密码',
    field: 'password',
    formItemProps: {
      rules: getFormRules(['required', 'password']),
    },
    component: 'Input',
    componentProps: {
      showPassword: true,
      placeholder: '请输入账号密码',
    },
  },
  {
    field: 'deptIdList',
    label: '选择部门',
    formItemProps: {
      rules: getFormRules(['required']),
    },
    component: 'Cascader',
    componentProps: {
      options: deptList.list.value,
      props: {
        label: 'name',
        value: 'deptId',
        emitPath: false,
        checkStrictly: true,
        multiple: true,
      },
      placeholder: '请选择（可搜索）',
      showAllLevels: false,
      filterable: true,
      clearable: true,
      class: 'w-full',
    },
  },
  {
    field: 'roleIdList',
    label: '选择角色',
    formItemProps: {
      rules: getFormRules(['required']),
    },
    component: SelectPagination,
    componentProps: {
      api: roleListApi,
      limit: 100,
      props: {
        label: 'name',
        value: 'roleId',
      },
      clearable: true,
      multiple: true,
      collapseTags: true,
      remoteShowSuffix: true,
      placeholder: '请选择（可搜索）',
    },
  },
])

function closedHandler() {
  formRef.value?.resetFields()
  model.value = {}
}

async function getInfo(manageId: string) {
  const { data } = await accountInfoApi({ manageId })

  roleList.list.value = data.roleList

  model.value = {
    ...data,
    roleIdList: data.roleList.map(_ => _.roleId),
    deptIdList: data.deptList.map(_ => _.deptId),
  }
}

function show({ id }: Recordable = {}) {
  visible.value = true

  if (id)
    getInfo(id)
}

defineExpose({
  show,
})
</script>

<template>
  <BmDrawer
    v-model="visible"
    title="新增/修改用户"
    @closed="closedHandler"
  >
    <BmForm
      ref="formRef"
      v-model="model"
      :schema="schema"
      label-position="top"
      class="w-100"
    />

    <template #footer>
      <BmButton @click="visible = false">
        取消
      </BmButton>
      <BmButton v-if="model.manageId" type="primary" plain @click="resetPassword()">
        重置密码
      </BmButton>
      <BmButton type="primary" @click="submit()">
        确认
      </BmButton>
    </template>
  </BmDrawer>
</template>

<style scoped>

</style>
