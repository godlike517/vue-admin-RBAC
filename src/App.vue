<script setup lang="ts">
import zhCn from 'element-plus/dist/locale/zh-cn.min.mjs'
</script>

<template>
  <ElConfigProvider :locale="zhCn">
    <RouterView />
  </ElConfigProvider>
</template>
