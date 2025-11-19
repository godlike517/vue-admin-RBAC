<script setup lang="ts">
import ProjectDetailInfo from './ProjectDetailInfo.vue'
import ProjectDetailOrder from './ProjectDetailOrder.vue'
import ProjectDetailAmount from './ProjectDetailAmount.vue'
import ProjectDetailLog from './ProjectDetailLog.vue'
import CountDown from '~/components/CountDown.vue'
import { projectInfoApi } from '~/api/project'
import { PROJECT_STATUS } from '~/constant/project'

const route = useRoute()
const info = ref<any>({})

const projectId = computed(() => route.query.id as string)

// 获取项目详情
async function getInfo() {
  const { data } = await projectInfoApi({ projectId: projectId.value })
  info.value = data
}

// 获取服务即将开始时间
const getWaitOrderTime = computed(() => {
  return (new Date(info.value.requireServiceStartTime).getTime() - new Date().getTime())
})

onMounted(() => {
  if (projectId.value)
    getInfo()
})
</script>

<template>
  <div class="flex flex-col gap-4">
    <ContentWrap>
      <div class="flex items-center justify-between">
        <div class="text-5 font-bold">
          项目状态：{{ PROJECT_STATUS[info.status]?.label }}
        </div>
        <div v-if="getWaitOrderTime > 0 && info.status !== 30" class="flex flex-center">
          服务将于
          <CountDown :is-max-hour="true" :times="getWaitOrderTime" @countdown="getInfo" />
          秒后开始
        </div>
      </div>
    </ContentWrap>

    <ContentWrap>
      <ProjectDetailInfo :info="info" />
    </ContentWrap>

    <ContentWrap>
      <ProjectDetailOrder />
    </ContentWrap>

    <ContentWrap>
      <ProjectDetailAmount />
    </ContentWrap>

    <ContentWrap>
      <ProjectDetailLog />
    </ContentWrap>
  </div>
</template>

<style scoped>
:deep(.item-title) {
  margin-bottom: 8px;
  font-size: 16px;
  font-weight: bold;
}
</style>
