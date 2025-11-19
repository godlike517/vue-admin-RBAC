<script setup lang="ts">
import AccountSet from '../components/AccountSet.vue'

const props = defineProps({
  info: {
    type: Object,
    default: () => { },
  },
})

const accountSetRef = ref()
const router = useRouter()

const mainAccount = computed(() => props.info?.mainAccount || {})
</script>

<template>
  <div class="border-1 rd-1">
    <div class="flex justify-between border-b p-3 text-4">
      商家主账号
      <div
        v-if="!mainAccount?.name"
        class="cursor-pointer c-primary"
        @click="accountSetRef.show({ businessId: props.info?.businessId })"
      >
        添加主账号
      </div>
    </div>

    <div class="flex p-8">
      <div class="content">
        <div class="flex">
          <span class="label">姓名</span> <span class="value">{{ mainAccount.name || '-' }}</span>
        </div>
        <div class="flex">
          <span class="label">账号</span><span class="value">{{ mainAccount.mobile || '-' }}</span>
        </div>
      </div>
    </div>
    <!-- 新增主账号 -->
    <AccountSet ref="accountSetRef" @success="router.push({ name: 'BusinessAccount' })" />
  </div>
</template>

<style scoped>
.content {
  line-height: 36px;

  .label {
    display: inline-block;
    width: 100px;
    color: #999;
    flex-shrink: 0;
  }
  .value{
    word-break: break-all;
  }
}
</style>
