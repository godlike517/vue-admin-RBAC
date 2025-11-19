<script setup lang="ts">
import BusinessDetail from './BusinessDetail.vue'
import StoreInfo from './StoreInfo.vue'

// 导航栏枚举值
const activeName = ref<any>('10')

// 导航栏列表
const tabsList = ref([
  { label: '商家信息', value: '10' },
  { label: '门店信息', value: '20' },
])

// 点击某个导航栏
function handleChange(name: string) {
  activeName.value = name
}
</script>

<template>
  <ContentWrap>
    <!-- 导航栏 -->
    <el-tabs v-model="activeName" @tab-change="handleChange">
      <el-tab-pane v-for="i in tabsList" :key="i.value" :label="i.label" :name="i.value" />
    </el-tabs>
    <!-- 商家信息 -->
    <BusinessDetail v-if="activeName === '10'" />
    <!-- 门店信息 -->
    <StoreInfo v-if="activeName === '20'" />
  </ContentWrap>
</template>

<style scoped>

</style>
