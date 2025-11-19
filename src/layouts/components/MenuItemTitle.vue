<script setup lang="ts">
const props = defineProps<{
  menu: Recordable
}>()
</script>

<template>
  <div v-if="props.menu?.meta?.icon" class="h-full w-6 flex-center flex-shrink-0">
    <i :class="props.menu?.meta?.icon" class="leading-none" />
  </div>
  <span class="ml-2">
    {{ props.menu?.meta?.title ?? props.menu.routePath }}
  </span>
</template>

<style scoped>

</style>
