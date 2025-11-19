<script setup lang="tsx">
import BusinessCard from './BusinessCard.vue'
import { getFormRules } from '~/utils'
import { businessAccountBindApi, businessListApi } from '~/api/business'
import { useApiList } from '~/hooks/useApiList'
import type { FormSchema } from '~/components/BmForm'
import BmForm from '~/components/BmForm'

const emit = defineEmits(['success'])
const businessList = useApiList<any>(businessListApi, {}, { immediate: false })

const formRef = ref()
const dialogVisible = ref(false)

const model = ref({
  businessAccountId: '',
  businessId: '',
})

const schema: FormSchema[] = [
  {
    field: 'businessId',
    label: '所属商家',
    formItemProps: {
      rules: getFormRules(['required']),
    },
    component: 'Select',
    componentProps: {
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
]

async function submit() {
  await formRef.value.validate()
  await businessAccountBindApi(model.value)
  dialogVisible.value = false
  emit('success')
}

function show(data) {
  model.value.businessAccountId = data.businessAccountId || ''
  dialogVisible.value = true
}

defineExpose({
  show,
})
</script>

<template>
  <ElDialog
    v-model="dialogVisible"
    title="新增绑定商家"
    width="720px"
    @close="formRef.resetFields()"
  >
    <div class="m-x-8">
      <BmForm
        ref="formRef"
        v-model="model"
        :schema="schema"
      />

      <div class="min-h-25">
        <BusinessCard v-if="model.businessId" :business-id="model.businessId" />
      </div>
    </div>

    <!-- button -->
    <template #footer>
      <BmButton
        @click="dialogVisible = false"
      >
        取消
      </BmButton>
      <BmButton
        type="primary"
        @click="submit"
      >
        确定
      </BmButton>
    </template>
  </ElDialog>
</template>

<style scoped>

</style>
