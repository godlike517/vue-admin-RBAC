<script setup lang="ts">
import { manageBalanceApi } from '~/api/manage'

const balance = ref<any>({})

// 是否警告
const isWarn = computed(() => {
  return Number(balance.value.wxBalance) * 0.8 < Number(balance.value.workerBalance)
})

onMounted(async () => {
  const { data } = await manageBalanceApi()
  balance.value = data
})
</script>

<template>
  <ContentWrap>
    <div class="h-[calc(var(--main-height)-96px)]">
      <p class="mb-4 text-4 font-bold">
        平台余额
      </p>
      <div class="ml-4">
        <div v-if="isWarn" class="inline-block">
          <el-alert class="w-none" title="师傅钱包余额已超过微信商户余额的80%，请尽快联系财务充值" type="warning" show-icon :closable="false" />
        </div>
        <ul class="mt-4 w-130 flex items-center justify-between">
          <li>
            <p class="text-6 font-bold">
              {{ balance.wxBalance }}元
            </p>
            <p class="text-3 c-gray">
              微信商户余额
            </p>
          </li>
          <li>
            <p class="text-6 font-bold">
              {{ balance.workerBalance }}元
            </p>
            <p class="text-3 c-gray">
              师傅钱包余额
            </p>
          </li>
          <li>
            <p class="text-6 font-bold">
              {{ balance.platformBalance }}元
            </p>
            <p class="text-3 c-gray">
              人事宝科技银行卡余额
            </p>
          </li>
        </ul>
      </div>
    </div>
  </ContentWrap>
</template>

<style lang="scss" scoped>

</style>
