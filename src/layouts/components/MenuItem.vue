<script setup lang="ts">
import MenuItemTitle from './MenuItemTitle.vue'
import MenuItem from '~/layouts/components/MenuItem.vue'

const props = defineProps<{
  menu: Recordable
}>()
</script>

<template>
  <ElSubMenu
    v-if=" props.menu?.children?.length"
    :key="props.menu.name"
    :index="props.menu.name"
  >
    <template #title>
      <MenuItemTitle :menu="props.menu" />
    </template>

    <MenuItem
      v-for="x in props.menu.children"
      :key="x.name"
      :menu="x"
    />
  </ElSubMenu>

  <ElMenuItem
    v-else
    :index="props.menu.name"
  >
    <MenuItemTitle
      :menu="props.menu"
    />
  </ElMenuItem>
</template>

<style lang="scss" scoped>

</style>
