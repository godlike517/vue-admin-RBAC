<script setup lang="tsx">
import BmForm from '~/components/BmForm'
import type { FormSchema } from '~/components/BmForm'
import { useUserStore } from '~/store/user'
import { getFormRules, getUuid } from '~/utils'

const userStore = useUserStore()

const router = useRouter()
const route = useRoute()

// 获取验证码
const uuid = ref(getUuid())
const captchaSrc = computed(() => `${import.meta.env.VITE_BASE_URL}/admin/captcha/get?uuid=${uuid.value}`)

const model = ref({
  account: 'admin',
  password: 'Aa123456',
  code: '',
  uuid: '',
})

const formRef = ref()

async function submit() {
  try {
    await formRef.value.validate()

    model.value.uuid = uuid.value

    await userStore.login(unref(model))

    router.push(route?.query?.redirect as string || '/')
  }
  catch (error: any) {
    console.error(error)

    // 验证码错误/账号密码错误/账号被禁用
    if (error?.code === 20000111 || error?.code === 20000120 || error?.code === 21000004) {
      uuid.value = getUuid()
      model.value.code = ''
    }
  }
}

const schema: FormSchema[] = [
  {
    field: 'account',
    formItemProps: {
      rules: getFormRules(['required']),
    },
    component: 'Input',
    componentProps: {
      placeholder: '用户名',
    },
  },
  {
    field: 'password',
    formItemProps: {
      rules: getFormRules(['required']),
    },
    component: 'Input',
    componentProps: {
      placeholder: '密码',
      showPassword: true,
    },
  },
  {
    field: 'code',
    component: 'Input',
    colProps: { span: 16 },
    formItemProps: {
      rules: getFormRules(['required']),
    },
    componentProps: {
      placeholder: '验证码',
    },
  },
  {
    colProps: { span: 8 },
    component: () => {
      return (
        <img
          class="ml-auto h-9.5 object-contain"
          src={captchaSrc.value}
          onClick={() => {
            uuid.value = getUuid()
          }}
        />
      )
    },
  },
  {
    component: 'Button',
    componentProps: {
      name: '登录',
      type: 'primary',
      class: 'w-full',
      onClick: submit,
    },
  },
]
</script>

<template>
  <div class="h-screen w-full flex-center">
    <div class="border-(1 solid) rd-3 p-4">
      <div class="mb-5 text-center text-8 c-primary font-bold">
        登录
      </div>
      <BmForm
        ref="formRef"
        v-model="model"
        :schema="schema"
        size="large"
        class="w-100"
        layout
      />
    </div>
  </div>
</template>

<style lang="scss" scoped>

</style>
