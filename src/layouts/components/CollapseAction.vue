<script setup lang="ts">
import { useAppStore } from '~/store/app'

const appStore = useAppStore()
</script>

<template>
  <div
    class="flex-center cursor-pointer"
    @click="appStore.isCollapse = !appStore.isCollapse"
  >
    <i class="i-ep-expand text-5" :class="[!appStore.isCollapse ? 'rotate--180deg' : '']" />
  </div>
</template>

<style scoped>

</style>
