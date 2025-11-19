<script setup lang="ts">
import UserPassword from '~/components/UserPassword.vue'
import { manageUpdateApi } from '~/api/manage'
import { useUserStore } from '~/store/user'
import { chooseFile, uploadFile } from '~/utils'

const userStore = useUserStore()

const { userInfo } = storeToRefs(userStore)

// 修改头像
async function saveHead() {
  const file = await chooseFile({
    accept: '.jpg, .jpeg, .png, .webp',
  })

  // 限制图片大小
  if (!Array.isArray(file) && file.size > 1024 * 1024 * 20)
    return ElMessage.error(`文件大小不能超过20MB`)

  const headUrl = await uploadFile(file as File)

  await manageUpdateApi({ headUrl })

  ElMessage.success('操作成功')

  userInfo.value.headUrl = headUrl
}

const userPasswordRef = ref()

// 修改密码
async function savePassword() {
  userPasswordRef.value?.show()
}

// 获取最后一级部门信息
function getLastDept(list) {
  if (list.length === 0)
    return ''
  return list[list.length - 1].name
}
</script>

<template>
  <ContentWrap>
    <div class="flex-center">
      <ul class="mt-8 flex flex-col gap-4">
        <li>
          <ElAvatar
            :size="80"
            :src="userInfo.headUrl"
            @click="saveHead"
          />
        </li>
        <li
          v-for="([title, value], index) in
            [
              ['工号', userInfo.manageId],
              ['姓名', userInfo.name],
              ['登录账号', userInfo.account],
              ['所属部门', getLastDept(userInfo.deptList)],
              ['角色', userInfo.roleList?.map(_ => _.name).join(',')],
            ]
          " :key="index"
        >
          <div class="flex">
            <div class="w-20">
              {{ title }}
            </div>
            <div>{{ value }}</div>
          </div>
        </li>
        <li>
          <div class="flex">
            <div class="w-20">
              密码
            </div>
            <div class="flex-center gap-2">
              <div>******</div>
              <div
                class="link"
                @click="savePassword()"
              >
                修改
              </div>
            </div>
          </div>
        </li>
      </ul>
    </div>
  </ContentWrap>

  <UserPassword ref="userPasswordRef" />
</template>

<style scoped>

</style>
