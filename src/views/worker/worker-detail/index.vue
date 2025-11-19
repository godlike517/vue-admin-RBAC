<script setup lang="ts">
import WorkerInfo from './WorkerInfo.vue'
import OrderRecord from './OrderRecord.vue'
import HistoryEvaluate from './HistoryEvaluate.vue'
import { workerInfoApi } from '~/api/worker'

const activeTabs = ref('10')
const route = useRoute()
const info = ref<any>({})

const workerId = computed(() => route.query.id as string)

// 获取小工详情
async function getInfo() {
  const { data } = await workerInfoApi({ workerId: workerId.value })
  info.value = data
}

onMounted(async () => {
  if (workerId.value)
    await getInfo()
})
</script>

<template>
  <ContentWrap>
    <el-tabs v-model="activeTabs" class="demo-tabs">
      <el-tab-pane label="小工信息" name="10">
        <WorkerInfo v-if="activeTabs === '10'" :info="info" @success="getInfo" />
      </el-tab-pane>
      <el-tab-pane label="接单记录" name="20">
        <OrderRecord v-if="activeTabs === '20'" :info="info" />
      </el-tab-pane>
      <el-tab-pane label="历史评价" name="30">
        <HistoryEvaluate v-if="activeTabs === '30'" :info="info" />
      </el-tab-pane>
    </el-tabs>
  </ContentWrap>
</template>

<style scoped>

</style>
