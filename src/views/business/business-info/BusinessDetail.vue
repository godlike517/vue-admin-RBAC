<script setup lang="ts">
import BaseInfo from './BaseInfo.vue'
import LeadAccount from './LeadAccount.vue'

import { businessInfoApi } from '~/api/business'

const route = useRoute()
const info = ref<any>({})

const businessId = computed(() => route.query.id as string)

async function getInfo() {
  const res = await businessInfoApi({ businessId: businessId.value })
  info.value = res.data
}

onMounted(async () => {
  if (businessId.value)
    getInfo()
})
</script>

<template>
  <ContentWrap>
    <div class="flex">
      <!-- 基本信息 -->
      <BaseInfo class="m-r-8 w-2/3" :info="info" @update="getInfo" />

      <!-- 主账号 -->
      <LeadAccount class="w-1/3" :info="info" />
    </div>
  </ContentWrap>
</template>

<style scoped>

</style>