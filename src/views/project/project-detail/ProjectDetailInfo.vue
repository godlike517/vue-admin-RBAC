<script setup lang="tsx">
import { divide } from 'xe-utils'
import type { DescSchema } from '~/components/BmDesc'
import BmDesc from '~/components/BmDesc'
import AmountTooltip from '~/components/AmountTooltip.vue'
import { formatDateMinute, formatIntervalTime } from '~/utils/format'

// import { PROJECT_SCOPE, PROJECT_STATUS } from '~/constant/project'
import { formatImgUrl } from '~/utils'

const props = defineProps({
  info: {
    type: Object,
    default: () => ({}),
  },
})

const schema = computed<any[]>(() => [
  {
    field: 'name',
    label: '项目名称：',
  },
  {
    field: 'statusEnum',
    label: '订单类型：',
    value: () => {
      // return PROJECT_STATUS[props.info.status]?.label
    },
  },
  {
    field: 'address',
    label: '服务地点：',
    value: () => {
      const { businessShopName, cityName, areaName, pointDetailAddress, address } = props.info
      return `${businessShopName}（${cityName}${areaName}${pointDetailAddress}${address}）`
    },
  },
  {
    field: 'time',
    label: '服务时间：',
    value: () => {
      const { requireServiceStartTime, requireServiceEndTime } = props.info
      return `${formatIntervalTime(requireServiceStartTime, requireServiceEndTime)}`
    },
  },
  {
    field: 'serviceUnitAmount',
    label: '服务单价：',
    value: () => {
      return `${props.info.serviceUnitAmount}元/人`
    },
  },
  {
    field: 'peopleCount',
    label: '所需人数：',
  },
  {
    field: 'scopeEnum',
    label: '可见范围：',
    // value: () => {
    //   return `${PROJECT_SCOPE[props.info.scope]?.label}`
    // },
  },
  {
    field: 'createDate',
    label: '下单时间：',
    value: () => {
      return formatDateMinute(props.info.createDate)
    },
  },
  {
    field: 'createName',
    label: '下单人：',
    value: () => {
      return `${props.info.createName}/${props.info.createMobile}`
    },
  },
  {
    field: 'actualExpendAmount',
    label: '实际消费：',
    value: () => {
      return (
        <div class="inline-block">
          <span>
            {props.info.actualExpendAmount}
            元
          </span>
          <AmountTooltip class="relative left-1 top-1" info={props.info} />
        </div>
      )
    },
  },
  {
    field: 'businessShopName',
    label: '门店信息：',
  },
  {
    field: 'businessName',
    label: '商家信息：',
    value: () => {
      return `${props.info.businessName}/${props.info.businessId}`
    },
  },
])
</script>

<template>
  <div>
    <div class="item-title">
      项目信息
    </div>
    <div>
      <BmDesc :data="props.info" :schema="schema" />

      <div v-if="props.info.description || props.info.imgUrl" class="mb-4 border-t-(1 #f5f5f5 solid)" />

      <!-- 项目描述 -->
      <div v-if="props.info.description" class="break-all">
        <p class="mb-4">
          项目描述：
        </p>
        <p>{{ props.info.description }}</p>
      </div>

      <!-- 项目图片 -->
      <div v-if="props.info.imgUrl">
        <p class="my-4">
          项目图片：
        </p>
        <div>
          <ElImage
            v-for="item in formatImgUrl(props.info?.imgUrl) "
            :key="item"
            class="m-r-4 h-25 w-25"
            :preview-src-list="props.info?.imgUrl.split(',')"
            :src="item"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>

</style>
