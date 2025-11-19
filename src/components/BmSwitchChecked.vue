<script setup lang="ts">
const props = defineProps({
  modelValue: {
    type: [Boolean, String, Number],
    default: false,
  },

  disabled: {
    type: Boolean,
    default: false,
  },

  activeValue: {
    type: [Boolean, String, Number],
    default: true,
  },

  inactiveValue: {
    type: [Boolean, String, Number],
    default: false,
  },

  text: String,
})

const emit = defineEmits(['update:modelValue', 'change'])

const checked = computed(() => props.modelValue === props.activeValue)

function onChange(value) {
  const val = value ? props.activeValue : props.inactiveValue
  emit('update:modelValue', val)
  emit('change', val)
}
</script>

<template>
  <ElCheckbox
    :model-value="checked"
    :disabled="props.disabled"
    @change="onChange"
  >
    <slot>
      {{ props.text }}
    </slot>
  </ElCheckbox>
</template>

<style scoped>

</style>
