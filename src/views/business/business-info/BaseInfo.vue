<script setup lang="ts">
import BusinessSave from '../components/BusinessSave.vue'
import { businessEnableApi } from '~/api/business'

const props = defineProps({
  info: {
    type: Object,
    default: () => { },
  },
})

const emit = defineEmits(['update'])

const saveRef = ref()

function updateInfo() {
  emit('update')
}

function edit() {
  saveRef.value.show({ info: props.info, title: '修改商家信息' })
}

async function switchChange() {
  await businessEnableApi({ businessId: props.info.businessId, isEnable: props.info.isEnable })

  // 操作成功
  ElMessage.success('操作成功')
}
</script>

<template>
  <div class="border-1 rd-1">
    <div class="flex justify-between border-b p-3 text-4">
      基本信息
      <div class="flex cursor-pointer items-center c-primary" @click="edit">
        <i class="i-ep-edit m-r-1" />
        修改
      </div>
    </div>

    <div class="flex p-8">
      <el-avatar :size="50" :src="info.headUrl" class="m-r-10 flex-shrink-0" />

      <div class="content m-r-16">
        <div class="flex">
          <span class="label">商家名称</span><span class="value">{{ info.businessName }}</span>
        </div>
        <div class="flex">
          <span class="label">商家ID</span> <span class="value">{{ info.businessId }}</span>
        </div>
        <div class="flex">
          <span class="label">创建时间</span><span class="value">{{ info.createDate }}</span>
        </div>
        <div class="flex">
          <span class="label">营业执照</span>
          <el-image
            v-if="info.license" style="width: 100px; height: 100px" :src="info.license"
            :preview-src-list="[info.license]" fit="cover"
          />
          <template v-else>
            -
          </template>
        </div>
        <div class="flex items-center">
          <span class="label">禁用/启用</span>
          <ElSwitch v-model="info.isEnable" :active-value="1" :inactive-value="0" @click="switchChange" />
          <span class="c-999 p-l-2">{{ info.isEnable ? '已启用' : '已禁用' }}</span>
        </div>
      </div>

      <div class="content">
        <div class="flex">
          <span class="label">联系人</span> <span class="value">{{ info.contacts }}</span>
        </div>
        <div class="flex">
          <span class="label">联系方式</span> <span class="value">{{ info.contactPhone }}</span>
        </div>
        <div class="flex">
          <span class="label">所在地区</span> <span class="value">{{ `${info.province}/${info.city}/${info.area}` }}</span>
        </div>
        <div class="flex">
          <span class="label">详细地址</span> <span class="value">{{
            `${info.pointAddress}${info.pointDetailAddress}${info.address}` }}</span>
        </div>
      </div>
    </div>

    <!-- 编辑 -->
    <BusinessSave ref="saveRef" @success="updateInfo" />
  </div>
</template>

<style scoped>
.content {
  line-height: 36px;

  .label {
    display: inline-block;
    width: 100px;
    color: #999;
    flex-shrink: 0;
  }

  .value {
    word-break: break-all;
  }
}
</style>
