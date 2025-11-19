<script setup lang="ts">
import CollapseAction from './CollapseAction.vue'
import LayoutHeaderUser from './LayoutHeaderUser.vue'
</script>

<template>
  <header>
    <div class="h-[var(--header-height)] flex items-center justify-between">
      <!-- left -->
      <div>
        <CollapseAction class="size-12" />
      </div>

      <!-- right -->
      <div>
        <LayoutHeaderUser />
      </div>
    </div>
  </header>
</template>

<style scoped>
</style>
