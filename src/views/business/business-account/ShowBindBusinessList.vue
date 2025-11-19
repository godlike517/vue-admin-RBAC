<script setup lang="tsx">
import BindBusinessList from '../components/BindBusinessList.vue'
import BindNewBusiness from '../components/BindNewBusiness.vue'

const dialogVisible = ref(false)

const info = ref({} as any)

const bindNewBusinessRef = ref()
const bindBusinessListRef = ref()

function updateBusinessList() {
  bindBusinessListRef.value.updateList()
}

function show(data) {
  info.value = data || {}

  dialogVisible.value = true
}

defineExpose({
  show,
})
</script>

<template>
  <ElDialog
    v-model="dialogVisible"
    title="查看账号绑定商家"
    width="720px"
  >
    <BmButton type="primary" @click="bindNewBusinessRef.show({ businessAccountId: info.businessAccountId })">
      新增
    </BmButton>
    <!-- list -->
    <BindBusinessList ref="bindBusinessListRef" :business-account-id="info.businessAccountId" class="m-t-4" />

    <!-- 绑定新商家 -->
    <BindNewBusiness ref="bindNewBusinessRef" @success="updateBusinessList" />
  </ElDialog>
</template>

<style scoped>

</style>
