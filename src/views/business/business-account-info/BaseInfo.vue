<script setup lang="ts">
import { ElMessage, ElMessageBox } from 'element-plus'
import { generatePassword } from '~/utils'
import { businessAccountEnableApi, businessAccountInfoApi, businessAccountResetPasswordApi } from '~/api/business'

const route = useRoute()

const info = ref({} as any)

const businessAccountId = computed(() => {
  return route.query.id as string
})

async function resetPassword() {
  try {
    const placeholderHtml = `确认重置账号 <span class="c-primary">${info.value.mobile}</span> 的密码？`
    await ElMessageBox.confirm(placeholderHtml, '提示', { dangerouslyUseHTMLString: true, confirmButtonText: '确认' })

    const password = generatePassword()
    await businessAccountResetPasswordApi({ businessAccountId: info.value.businessAccountId, password })

    const successHtml = `
    账号密码已重置，请您手动复制账号密码！<br/>
    用户名：${info.value.name}<br/>
    密码：${password}<br/>
    `
    await ElMessageBox.confirm(successHtml, '提示', { dangerouslyUseHTMLString: true, showCancelButton: false, confirmButtonText: '确认' })
  }
  catch (error) {

  }
}

async function switchChange() {
  await businessAccountEnableApi({ businessAccountId: info.value.businessAccountId, isEnable: info.value.isEnable })

  // 操作成功
  ElMessage.success('操作成功')
}

async function getInfo() {
  const res = await businessAccountInfoApi({ businessAccountId: businessAccountId.value })
  info.value = res.data
}

onMounted(() => {
  if (businessAccountId)
    getInfo()
})
</script>

<template>
  <div class="border-1">
    <div class="border-b p-3 text-4">
      基本信息
    </div>

    <div class="flex p-8">
      <el-avatar :size="68" :src="info.headUrl" class="m-r-10" />

      <div class="content m-r-16">
        <div class="flex">
          <span class="label">姓名</span> <span class="value">{{ info.name }}</span>
        </div>
        <div class="flex">
          <span class="label">手机号</span> <span class="value">{{ info.mobile }}</span>
        </div>
        <div class="flex">
          <span class="label">账号ID</span> <span class="value">{{ info.businessAccountId }}</span>
        </div>
        <div class="flex">
          <span class="label">创建时间</span><span class="value">{{ info.createDate }}</span>
        </div>
      </div>
      <div class="content">
        <div class="flex">
          <span class="label">登录账号</span><span class="value"> {{ info.mobile }}</span>
        </div>
        <div>
          <span class="label">登录密码</span>
          ******
          <span class="cursor-pointer p-l-2 c-primary" @click="resetPassword">重置密码</span>
        </div>
        <div class="flex items-center">
          <span class="label">禁用/启用</span>
          <ElSwitch
            v-model="info.isEnable"
            :active-value="1"
            :inactive-value="0"
            @click="switchChange"
          />
          <span class="c-999 p-l-2">{{ info.isEnable ? '已启用' : '已禁用' }}</span>
        </div>
      </div>
    </div>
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
    word-wrap: break-word;
  }
}
</style>
