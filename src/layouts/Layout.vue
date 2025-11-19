<script setup lang="ts">
import LayoutHeader from './components/LayoutHeader.vue'
import LayoutAside from './components/LayoutAside.vue'
import LayoutMain from './components/LayoutMain.vue'

import { useAppStore } from '~/store/app'

const appStore = useAppStore()
</script>

<template>
  <div
    class="grid grid-cols-[var(--aside-width)_calc(100vw-var(--aside-width))] grid-rows-[var(--header-height)_calc(100vh-var(--header-height))] overflow-hidden transition-all"
    :style="`
      --aside-width: ${appStore.isCollapse ? '64px' : '240px'};
      --header-height: 48px;
      --main-height: calc(100vh - var(--header-height));
    `"
  >
    <LayoutAside class="row-span-2" />
    <LayoutHeader />
    <LayoutMain />
  </div>
</template>

<style scoped>
</style>
