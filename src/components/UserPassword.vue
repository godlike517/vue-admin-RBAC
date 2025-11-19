<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import { managePwdModifyApi } from '~/api/manage'
import BmDialog from '~/components/BmDialog'
import type { FormSchema } from '~/components/BmForm'
import BmForm from '~/components/BmForm'
import { useConfirmPassword } from '~/hooks/useRules'
import { useUserStore } from '~/store/user'
import { getFormRules, phoneDesensitization } from '~/utils'

const userStore = useUserStore()

const visible = ref(false)

const formRef = ref<FormInstance>()

// 手机脱敏

const model = ref({
  _account: phoneDesensitization(userStore.userInfo.account as string),
  account: userStore.userInfo.account,
  oldPassword: '',
  newPassword: '',
  confirmPassword: '',
})

async function submit() {
  try {
    await formRef.value?.validate()

    await managePwdModifyApi(unref(model))

    ElMessage.success('操作成功，请重新登录')

    setTimeout(() => {
      userStore.logout()
    }, 1000)
  }
  catch (error) {

  }
}

const schema: FormSchema[] = [
  {
    field: '_account',
    label: '登录账号',
    component: 'Input',
    componentProps: {
      disabled: true,
    },
  },
  {
    field: 'oldPassword',
    label: '原密码',
    formItemProps: {
      rules: getFormRules(['required']),
    },
    component: 'Input',
    componentProps: {
      showPassword: true,
    },
  },
  {
    field: 'newPassword',
    label: '新密码',
    formItemProps: {
      rules: getFormRules(['required', 'password']),
    },
    component: 'Input',
    componentProps: {
      showPassword: true,
    },
  },
  {
    field: 'confirmPassword',
    label: '确认密码',
    formItemProps: {
      rules: [
        ...getFormRules(['required']),
        useConfirmPassword(model, 'newPassword'),
      ],
    },
    component: 'Input',
    componentProps: {
      showPassword: true,
    },
  },

]

function closedHandler() {
  formRef.value?.resetFields()
  model.value.confirmPassword = ''
}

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
    title="修改密码"
    @closed="closedHandler"
    @cancel="visible = false"
    @confirm="submit()"
  >
    <BmForm
      ref="formRef"
      v-model="model"
      :schema="schema"
      label-width="120px"
    />
  </BmDialog>
</template>

<style scoped>

</style>
