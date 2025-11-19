<script setup lang="ts">
import MenuItem from './MenuItem.vue'

import { useAppStore } from '~/store/app'
import { usePermissionStore } from '~/store/permission'

const router = useRouter()

const appStore = useAppStore()
const permissionStore = usePermissionStore()

const activeMenu = computed(() => {
  const { name } = unref(router.currentRoute)

  return name as string
})

function menuSelectHandler(index: string) {
  router.push({ name: index })
}
</script>

<template>
  <ElMenu
    :collapse="appStore.isCollapse"
    :default-active="activeMenu"
    :collapse-transition="false"
    @select="menuSelectHandler"
  >
    <MenuItem
      v-for="menu in permissionStore.menuList"
      :key="menu.name"
      :menu="menu"
    />
  </ElMenu>
</template>

<style scoped lang="scss">
.el-menu {
  border-right: none;
}
</style>
