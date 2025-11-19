<script setup lang="tsx">
import { ElMessageBox, ElTag } from 'element-plus'
import { mapTree } from 'xe-utils'
import PermissionSave from './PermissionSave.vue'
import { permissionDelApi, permissionListAllApi } from '~/api/permission'
import { businessPermissionDelApi, businessPermissionListAllApi } from '~/api/business'
import type { TableColumn } from '~/components/BmTable'
import BmTable from '~/components/BmTable'

import { PERMISSION_TYPE } from '~/constant/permission'
import { permissionResponseFormat } from '~/store/permission'

const saveRef = ref()

const permissionList = ref<any>([])

// 导航栏枚举值
const activeName = ref<any>('10')

// 导航栏列表
const tabsList = ref([
  { label: '后台菜单配置', value: '10' },
  { label: '商家端菜单配置', value: '20' },
])

// 点击某个导航栏
function handleChange(name: string) {
  activeName.value = name

  updatePermissionList()
}

// 更新权限列表
function updatePermissionList() {
  switch (activeName.value) {
    case '10':
      getPermissionList()
      break
    case '20':
      getBusinessPermissionList()
      break
  }
}

// 新增/修改权限
function permissionSaveHandler(row, type) {
  let id = ''
  let parentId = ''
  if (type === 'add')
    parentId = activeName.value === '10' ? row.permissionId : row.businessPermissionId

  else if (type === 'edit')
    id = activeName.value === '10' ? row.permissionId : row.businessPermissionId

  saveRef.value.permissionList = permissionList.value
  saveRef.value.permissionType = activeName.value
  saveRef.value.show({ id, parentId })
}

// 删除权限
async function menuRemoveHandler(row) {
  try {
    await ElMessageBox.confirm('菜单删除后将无法恢复且会严重影响用户端使用，确认删除菜单？', '提示', { type: 'warning', confirmButtonText: '确认' })

    // 删除后台权限
    if (activeName.value === '10') {
      const { permissionId } = row
      await permissionDelApi({ permissionId })
      getPermissionList()
    }
    // 删除商家权限
    else {
      const { businessPermissionId } = row
      await businessPermissionDelApi({ businessPermissionId })
      getBusinessPermissionList()
    }

    ElMessage.success('删除成功')
  }
  catch (error) {

  }
}

// 表格
const columns = computed<TableColumn[]>(() => [
  {
    field: 'title',
    label: '菜单名称',
    align: 'left',
  },
  {
    field: 'type',
    label: '类型',
    slots: {
      default: ({ row }) => (<ElTag type={PERMISSION_TYPE[row.type]?.type}>{PERMISSION_TYPE[row.type]?.label}</ElTag>),
    },
  },
  {
    field: 'path',
    label: '路由',
  },
  {
    field: 'sort',
    label: '排序',
  },
  {
    field: 'isSystem',
    label: '是否系统菜单',
    if: () => activeName.value !== '10',
    slots: {
      default: ({ row }) => (<span>{ row.isSystem ? '是' : '否' }</span>),
      header: () => (
        <div class="flex">
          <span>是否系统菜单</span>
          <el-tooltip
            class="box-item"
            effect="dark"
            content="系统菜单是指不需要客户主动分配权限的菜单"
            placement="top"
          >
            <i class="i-ep-question-filled cursor-pointer text-5" />
          </el-tooltip>
        </div>
      ),
    },
  },
  {
    field: 'isInit',
    label: '是否初始菜单',
    if: () => activeName.value !== '10',
    slots: {
      default: ({ row }) => (<span>{ row.isInit ? '是' : '否' }</span>),
      header: () => (
        <div class="flex">
          <span>是否初始菜单</span>
          <el-tooltip
            class="box-item"
            effect="dark"
            content="初始菜单是指创建客户时客户默认拥有权限的菜单"
            placement="top"
          >
            <i class="i-ep-question-filled cursor-pointer text-5" />
          </el-tooltip>
        </div>
      ),
    },
  },
  {
    label: '操作',
    width: 160,
    buttonList: [
      { name: '修改', onClick: ({ row }) => { permissionSaveHandler(row, 'edit') } },
      { name: '删除', onClick: ({ row }) => { menuRemoveHandler(row) } },
      // { name: '新增', onClick: ({ row }) => { permissionSaveHandler(row, 'add') } },
    ],
  },
])

// 获取后台端权限列表
async function getPermissionList() {
  const { data } = await permissionListAllApi()
  permissionList.value = mapTree(data, (item) => {
    return permissionResponseFormat(item, 'permissionId')
  })
}

// 获取商家端权限列表
async function getBusinessPermissionList() {
  const { data } = await businessPermissionListAllApi()
  permissionList.value = mapTree(data, (item) => {
    return permissionResponseFormat(item, 'businessPermissionId')
  })
}

getPermissionList()
</script>

<template>
  <ContentWrap>
    <!-- 导航栏 -->
    <div class="mb-5">
      <el-tabs v-model="activeName" @tab-change="handleChange">
        <el-tab-pane v-for="i in tabsList" :key="i.value" :label="i.label" :name="i.value" />
      </el-tabs>
    </div>

    <div class="mb-4 flex justify-end">
      <ElButton type="primary" @click="saveRef.show()">
        新增
      </ElButton>
    </div>

    <!-- 运营权限列表 -->
    <BmTable
      v-if="activeName === '10'"
      :columns="columns"
      :data="permissionList"
      row-key="permissionId"
      align="center"
      show-overflow-tooltip
    />
    <!-- 商家权限列表 -->
    <BmTable
      v-else
      :columns="columns"
      :data="permissionList"
      row-key="businessPermissionId"
      align="center"
      show-overflow-tooltip
    />
  </ContentWrap>

  <PermissionSave
    ref="saveRef"
    :permission-type="activeName"
    :permission-list="permissionList"
    @success="updatePermissionList"
  />
</template>

<style scoped>

</style>
