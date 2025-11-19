<script setup lang="ts">
import { businessInfoApi } from '~/api/business'
import { formatDateMinute } from '~/utils/format'

const props = defineProps({
  businessId: {
    type: String,
    default: '',
  },
})

const info = ref({} as any)

function getInfo() {
  businessInfoApi({ businessId: props.businessId }).then((res) => {
    info.value = res.data
  })
}

watch(
  () => props.businessId,
  (newVal) => {
    if (newVal)
      getInfo()
  },
  {
    immediate: true,
  },
)
</script>

<template>
  <ElCard>
    <div class="flex">
      <el-avatar :size="50" src="" class="m-4 m-r-8" />

      <div class="m-t-4">
        <div class="m-b-4">
          <span class="label">用户名：</span>
          <span class="value">{{ info.businessName }}</span>
        </div>
        <div class="m-b-4">
          <span class="label">商家ID：</span>
          <span class="value">{{ info.businessId }}</span>
        </div>
        <div class="m-b-4">
          <span class="label">创建时间：</span>
          <span class="value">{{ formatDateMinute(info.createDate) }}</span>
        </div>
        <div class="m-b-4">
          <span class="label">所在地区：</span>
          <span class="value">{{ `${info.province}/${info.city}/${info.area}` }}</span>
        </div>
        <div class="m-b-4">
          <span class="label">详细地址：</span>
          <span class="value">{{ `${info.pointDetailAddress}${info.address || ''}` }}</span>
        </div>
      </div>
    </div>

    <!-- 提示 -->
    <!-- <ElAlert title=" 该商家已存在主账号，确认后所选账号将作为普通成员加入商家" type="warning" show-icon :closable="false" /> -->
  </ElCard>
</template>

<style scoped lang="scss">
.label{
    color: #8893AB;
    display: inline-block;
    width: 80px;
}
.value{
    color: #485259;
    word-break: break-all;
}
</style>
