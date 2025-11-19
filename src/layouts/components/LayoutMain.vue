<script setup lang="ts">

</script>

<template>
  <main>
    <ElScrollbar class="bg-gray-100">
      <div class="p-8">
        <RouterView>
          <template #default="{ Component, route }">
            <component :is="Component" :key="route.name" />
          </template>
        </RouterView>
      </div>
    </ElScrollbar>
  </main>
</template>
