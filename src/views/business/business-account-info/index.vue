<script setup lang="ts">
import BindBusinessList from '../components/BindBusinessList.vue'
import BindNewBusiness from '../components/BindNewBusiness.vue'
import BaseInfo from './BaseInfo.vue'

const route = useRoute()

const businessAccountId = route.query.id as string

const bindNewBusinessRef = ref()
const bindBusinessListRef = ref()
const activeName = ref('账号信息')

function updateBusinessList() {
  bindBusinessListRef.value.updateList()
}
</script>

<template>
  <ContentWrap>
    <ElTabs v-model="activeName">
      <ElTabPane v-for="item in ['账号信息', '绑定商家']" :key="item" :name="item" :label="item" />
    </ElTabs>
    <BaseInfo v-if="activeName === '账号信息'" />

    <!-- 绑定商家 -->
    <div v-if="activeName === '绑定商家'">
      <BmButton type="primary" @click="bindNewBusinessRef.show({ businessAccountId })">
        新增
      </BmButton>
      <BindBusinessList ref="bindBusinessListRef" :business-account-id="businessAccountId" class="m-t-4" />

      <BindNewBusiness ref="bindNewBusinessRef" @success="updateBusinessList" />
    </div>
  </ContentWrap>
</template>

<style scoped>

</style>
