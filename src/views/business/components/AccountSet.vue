<script setup lang="tsx">
import type { FormInstance } from 'element-plus'

import { ElMessageBox } from 'element-plus'

import BmForm from '~/components/BmForm'
import BmUpload from '~/components/BmUpload.vue'
import type { FormSchema } from '~/components/BmForm'
import { generatePassword, getFormRules } from '~/utils'

import { businessAccountSaveApi, businessListApi } from '~/api/business'

import BmDrawer from '~/components/BmDrawer'
import { useApiList } from '~/hooks/useApiList'

// import type { Dept } from '~/api/dept'
// import { deptListAllApi } from '~/api/dept'

const emit = defineEmits(['success'])
const businessDisabled = ref(false)

// const deptList = useApiList<Dept>(deptListAllApi)
const businessList = useApiList<any>(businessListApi, {}, { immediate: false })

const visible = ref(false)

const formRef = ref<FormInstance>()

const model = ref({
  businessId: '',
  mobile: '',
})

async function submit() {
  try {
    await formRef.value?.validate()

    const password = generatePassword()

    await businessAccountSaveApi({ ...model.value, password })

    ElMessage.success('操作成功')

    const successHtml = `
    账号已创建成功，请您手动复制账号密码！<br/>
    登录账号：${model.value.mobile}<br/>
    初始密码：${password}<br/>
    `
    await ElMessageBox.confirm(successHtml, '提示', { dangerouslyUseHTMLString: true, showCancelButton: false, confirmButtonText: '确认' })

    visible.value = false

    emit('success')
  }
  catch (error) {
    console.error(error)
  }
}

const schema = computed<FormSchema[]>(() => [

  // {
  //   field: 'mobile',
  //   label: '登录账号',
  //   formItemProps: {
  //     rules: getFormRules(['required', 'mobile']),
  //   },
  //   component: 'Input',
  //   componentProps: {
  //     maxlength: 11,
  //   },
  // },
  {
    field: 'name',
    label: '姓名',
    formItemProps: {
      rules: getFormRules(['required']),
    },
    component: 'Input',
    componentProps: {
      maxlength: 20,
      placeholder: '请输入姓名',
      showWordLimit: true,
    },
  },
  {
    field: 'mobile',
    label: '手机号',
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
    field: 'businessId',
    label: '所属商家',
    formItemProps: {
      rules: getFormRules(['required']),
    },
    component: 'Select',
    componentProps: {
      disabled: businessDisabled.value,
      fitInputWidth: true,
      options: businessList.list.value,
      placeholder: '请选择（可搜索）',
      props: {
        label: 'businessName',
        value: 'businessId',
      },
      clearable: true,
      filterable: true,
      // multiple: true,
      remote: true,
      remoteMethod: async (value, resolve) => {
        if (value.trim() === '') {
          const list = model.value.businessId ? businessList.list.value : []
          resolve(list)
          return
        }

        await businessList.getList({
          limit: 20,
          page: 1,
          businessName: value,
        })

        resolve(businessList.list.value)
      },
    },
  },
  {
    field: 'headUrl',
    label: '头像',
    component: BmUpload,

  },
])

function openHandler() {}

function closedHandler() {
  formRef.value?.resetFields()
  businessDisabled.value = false
}

function show(data) {
  const { businessId } = data || {}
  if (businessId) {
    businessDisabled.value = true
    businessList.getList({
      limit: 20,
      page: 1,
      businessId,
    })
    model.value.businessId = businessId
  }

  businessList.getList({
    limit: 20,
    page: 1,
  })

  visible.value = true
}

defineExpose({
  show,
})
</script>

<template>
  <BmDrawer
    v-model="visible" title="新增主账号"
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
        label-position="top"
      />
    </div>
  </BmDrawer>
</template>

<style scoped>

</style>
