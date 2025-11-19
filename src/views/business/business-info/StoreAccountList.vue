<script setup lang="tsx">
import { ElTag } from 'element-plus'
import BmTable from '~/components/BmTable'
import type { TableColumn } from '~/components/BmTable'
import { useViewList } from '~/hooks/useViewList'
import { businessAccountListApi } from '~/api/business'
import { formatDateMinute } from '~/utils/format'

const visible = ref(false)

const viewList = useViewList({
  dataListApi: businessAccountListApi
})

const columns: TableColumn[] = [
  {
    field: 'businessAccountId',
    label: '账号ID',
    width: 190,
  },
  {
    field: 'mobile',
    label: '登录账号',
    width: 190,
    slots: {
      default: ({ row }) => {
        if (row.mobile) {
          let mainSet: any = null
          // 是否显示主账号标签
          if (row.isMain)
            mainSet = <ElTag class="mx-1" size="small">主账号</ElTag>

          return (
            <span>
              {row.mobile}
              {mainSet}
            </span>
          )
        }
        else { return <span>-</span> }
      },
    },
  },
  {
    field: 'name',
    label: '姓名',
  },
  {
    field: 'mobile',
    label: '手机号',
  },
  {
    field: 'isEnable',
    label: '账号状态',
    slots: { default: ({ row }) => {
      return (
        <div>{row.isEnable ? '已启用' : '已禁用'}</div>
      )
    } },
  },
  {
    field: 'createDate',
    label: '创建时间',
    formatter: (_, __, value) => formatDateMinute(value),
  },
]

// 初始化表单
function show(shopId: string) {
  console.log("shopId: ",shopId);
  
  if(shopId){
    viewList.dataForm.businessShopId = shopId
    viewList.query()
    visible.value = true
  }
}

defineExpose({
  show,
})
</script>

<template>
  <ElDialog
    v-model="visible"
    title="商家店铺账号详情"
    width="1000px"
  >

  <BmTable
      v-model:current-page="viewList.page"
      v-model:page-size="viewList.limit"
      :data="viewList.dataList"
      :total="viewList.total"
      :columns="columns"
      align="center"
      show-overflow-tooltip
    />

  </ElDialog>
</template>

<style scoped>
</style>
