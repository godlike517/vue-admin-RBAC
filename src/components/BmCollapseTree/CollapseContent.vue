<script setup lang="ts">
const props = defineProps({
  options: {
    type: Object as PropType<Recordable>,
    default: () => ({}),
  },
})

const configs = inject<any>('configs', {})
const model = inject<any>('model', [])
const checkedChange = inject<any>('checkedChange')
</script>

<template>
  <div class="pl-5.5">
    <div
      v-for="item in props.options"
      :key="item[configs.value]"
    >
      <!-- content -->
      <div>
        <ElCheckbox
          :key="+model.includes(item[configs.value])"
          :checked="model.includes(item[configs.value])"
          @change="(value) => { checkedChange(value, item[configs.value]) }"
        >
          <slot :data="item">
            {{ item[configs.label] }}
          </slot>
        </ElCheckbox>
      </div>

      <!-- children -->
      <div>
        <CollapseContent
          v-if="item[configs.children] && item[configs.children].length"
          :options="item[configs.children]"
        >
          <template #default="scope">
            <slot v-bind="scope" />
          </template>
        </CollapseContent>
      </div>
    </div>
  </div>
</template>

<style scoped>

</style>
