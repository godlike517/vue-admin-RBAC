<script setup lang="ts">
const props = defineProps({
  icon: Boolean,
})
</script>

<template>
  <img v-if="props.icon" src="/src/assets/svg/logo_icon.svg">
  <img v-else src="/src/assets/svg/logo.svg">
</template>

<style scoped>

</style>
