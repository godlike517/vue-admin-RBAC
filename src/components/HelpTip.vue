<script setup lang="ts">
const attrs = useAttrs()
</script>

<template>
  <ElTooltip
    v-bind="{
      'popper-class': 'max-w-50 text-3.5! text-justify',
      'placement': 'top',
      ...attrs,
    }"
  >
    <slot>
      <i class="i-carbon-help-filled text-3.5!" />
    </slot>
  </ElTooltip>
</template>

<style scoped>

</style>
