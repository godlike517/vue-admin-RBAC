<script setup lang="tsx">
import { ElSwitch } from 'element-plus'
import { workerContractShowApi, workerEnableApi } from '~/api/worker'
import { formatDateMinute } from '~/utils/format'

const props = defineProps({
  info: {
    type: Object,
    default: () => { },
  },
})

const emit = defineEmits(['success'])

// 获取小工头像
const headUrl = computed(() => (props.info.headUrl || `${import.meta.env.VITE_ALI_URL}/worker-mp/defaultAvatar.png`) as string)

const schema = [
  {
    field: 'name',
    label: '姓名',
  },
  {
    field: 'mobile',
    label: '手机号',
  },
  {
    field: 'workerId',
    label: '账号ID',
  },
  {
    field: 'createDate',
    label: '注册时间',
    render: ({ field }) => {
      return formatDateMinute(props.info[field])
    },
  },
  {
    field: 'idCard',
    label: '身份证号',
  },
  {
    field: 'isReal',
    label: '实名认证',
  },
  {
    field: 'signFlowStatus',
    label: '合同签约',
  },
  {
    field: 'healthCertificateUrl',
    label: '健康证',
  },
  {
    field: 'balance',
    label: '钱包余额',
  },
  {
    field: 'isEnable',
    label: '禁用/启用',
    render: (scope) => {
      return (
        <ElSwitch
          modelValue={props.info[scope.field]}
          activeValue={1}
          inactiveValue={0}
          onClick={async () => {
            const isEnable = +!props.info.isEnable
            workerEnableApi({
              workerId: props.info.workerId,
              isEnable,
            })
              .then(() => {
                props.info.isEnable = isEnable
                emit('success')
              })
          }}
        >
        </ElSwitch>
      )
    },
  },

]

// 获取合同文件
async function getContract() {
  // 调合同的三方接口，获取要下载的合同文件地址，然后下载
  const { data } = await workerContractShowApi({ workerId: props.info.workerId })
  window.open(data)
}

// 获取健康证文件
function getHealthCertificate() {
  if (!props.info.healthCertificateUrl)
    return
  window.open(props.info.healthCertificateUrl)
}
</script>

<template>
  <div>
    <el-avatar :size="60" :src="headUrl" />
  </div>
  <ul class="grid grid-(flow-col cols-2 rows-4 gap-2) items-center">
    <li
      v-for="(item, index) in schema"
      :key="index"
    >
      <div class="flex items-center">
        <div class="w-20 c-text-secondary">
          {{ item.label }}
        </div>
        <component :is="item.render" v-if="item.render" :field="item.field" :label="item.label" />
        <div v-else-if="item.field === 'isReal'" :class="info.isReal ? 'c-success' : 'c-warning'">
          {{ info.isReal ? '已认证' : '未认证' }}
        </div>
        <div v-else-if="item.field === 'signFlowStatus'" :class="info.signFlowStatus === 20 ? 'c-success' : 'c-warning'">
          {{ info.signFlowStatus === 20 ? '已签约' : '未签约' }} <span v-if="info.signFlowStatus === 20" class="i-ep-download relative top-1 cursor-pointer font-700" @click="getContract" />
        </div>
        <div v-else-if="item.field === 'healthCertificateUrl'" :class="info.healthCertificateUrl ? 'c-success' : 'c-warning'">
          {{ info.healthCertificateUrl ? '已上传' : '未上传' }} <span v-if="info.healthCertificateUrl" class="i-ep-download relative top-1 cursor-pointer font-700" @click="getHealthCertificate" />
        </div>
        <div v-else-if="item.field === 'balance'">
          ¥{{ info.balance }}
        </div>
        <span v-else>{{ info[item.field] || '-' }}</span>
      </div>
    </li>
  </ul>
  <ul class="mt-6 flex gap-4">
    <li class="min-w-45 rd-1 bg-#f2f2f2 px-4 py-2">
      接单总量：{{ info.orderCount || '-' }}
    </li>
    <li class="min-w-45 rd-1 bg-#f2f2f2 px-4 py-2">
      服务总额(元)：{{ info.serviceAmount || '-' }}
    </li>
    <li class="min-w-45 rd-1 bg-#f2f2f2 px-4 py-2">
      客单价(元)：{{ info.unitAmount || '-' }}
    </li>
    <li class="min-w-45 rd-1 bg-#f2f2f2 px-4 py-2">
      服务总时长(时)：{{ info.serviceTimeCount || '-' }}
    </li>
  </ul>
</template>

<style scoped>

</style>
