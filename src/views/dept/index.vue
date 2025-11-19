<script setup lang="tsx">
import { ElMessageBox, ElTag } from 'element-plus'
import DeptSave from './DeptSave.vue'
import BmTable from '~/components/BmTable'
import type { TableColumn } from '~/components/BmTable'
import { deptDelApi, deptListAllApi } from '~/api/dept'
import { useViewList } from '~/hooks/useViewList'

const saveRef = ref()

const viewList = useViewList({
  dataListApi: deptListAllApi,
  dataListIsPage: false,
})

function saveHandler(row) {
  saveRef.value.show(row)
}

async function removeHandler(deptId: string) {
  try {
    await ElMessageBox.confirm('确认删除该部门？', '提示', { type: 'warning', confirmButtonText: '确认' })

    await deptDelApi({ deptId })

    ElMessage.success('操作成功')

    viewList.query()
  }
  catch (error) {

  }
}

const columns: TableColumn[] = [
  {
    field: 'name',
    label: '部门名称',
    slots: {
      default: ({ row }) => {
        if (row.name) {
          let mainSet: any = null
          // 是否显示主账号标签
          if (row.isDefault)
            mainSet = <ElTag class="mx-1" size="small">默认</ElTag>

          return (
            <span>
              {row.name}
              {mainSet}
            </span>
          )
        }
        else { return <span>-</span> }
      },
    },
  },
  {
    field: 'sort',
    label: '排序',
  },
  {
    label: '操作',
    width: 160,
    buttonList: [
      { name: '修改', onClick: ({ row }) => { saveHandler(row) } },
      { if: ({ row }) => !row.isDefault, name: '删除', onClick: ({ row }) => { removeHandler(row.deptId) } },
      { name: '新增', onClick: ({ row }) => { saveHandler({ parentId: row.deptId }) } },
    ],
  },
]

viewList.query()
</script>

<template>
  <ContentWrap>
    <div class="mb-4 flex justify-end">
      <ElButton type="primary" @click="saveRef.show()">
        新增
      </ElButton>
    </div>
    <BmTable
      :columns="columns"
      :data="viewList.dataList"
      :loading="viewList.loading"
      row-key="deptId"
      show-overflow-tooltip
    />
  </ContentWrap>

  <DeptSave
    ref="saveRef"
    :dept-list="viewList.dataList"
    @success="viewList.getDataList"
  />
</template>

<style scoped>

</style>
