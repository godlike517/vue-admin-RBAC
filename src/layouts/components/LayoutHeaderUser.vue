<script setup lang="ts">
import UserPassword from '~/components/UserPassword.vue'
import { useUserStore } from '~/store/user'

const router = useRouter()
const userStore = useUserStore()

const account = computed(() => userStore.userInfo.account)

const userPasswordRef = ref()
</script>

<template>
  <ElDropdown trigger="click">
    <div class="flex items-center gap-2 px-4">
      <ElAvatar :src="userStore.userInfo.headUrl" :size="40" class="flex-shrink-0" />
      <span>{{ account }}</span>
      <i class="i-ep-arrow-down flex-shrink-0 text-4" />
    </div>
    <template #dropdown>
      <ElDropdownMenu>
        <ElDropdownItem @click="router.push({ name: 'User' })">
          个人中心
        </ElDropdownItem>
        <ElDropdownItem @click="userPasswordRef.show()">
          修改密码
        </ElDropdownItem>
        <ElDropdownItem @click="router.push({ name: 'Balance' })">
          平台余额
        </ElDropdownItem>
        <ElDropdownItem @click="userStore.logout()">
          退出登录
        </ElDropdownItem>
      </ElDropdownMenu>
    </template>
  </ElDropdown>

  <UserPassword ref="userPasswordRef" />
</template>

<style scoped>

</style>
