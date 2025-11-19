<script setup lang="ts">
import Menu from './Menu.vue'
import { useAppStore } from '~/store/app'

const appStore = useAppStore()
</script>

<template>
  <aside>
    <div class="h-full flex flex-col">
      <div class="h-[var(--header-height)] flex-center flex-shrink-0 p-2">
        <div>
          <Logo :icon="appStore.isCollapse" />
        </div>
      </div>
      <ElScrollbar class="flex-grow">
        <Menu />
      </ElScrollbar>
    </div>
  </aside>
</template>

<style scoped>

</style>
