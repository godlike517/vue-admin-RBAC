<script setup lang="ts">
const { currentRoute } = useRouter()

const breadcrumbList = computed(() => {
  return unref(currentRoute).matched.filter(_ => _.path !== '/')
})
</script>

<template>
  <ElBreadcrumb separator="/">
    <ElBreadcrumbItem :to="{ path: '/' }">
      首页
    </ElBreadcrumbItem>
    <ElBreadcrumbItem v-for="item in breadcrumbList" :key="item.path" :to="{ path: item.path }">
      {{ item.meta.title }}
    </ElBreadcrumbItem>
  </ElBreadcrumb>
</template>

<style lang="scss" scoped>

</style>
