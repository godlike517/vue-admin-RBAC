<script setup lang="tsx">
// import type { FormInstance } from 'element-plus'
import { ElMessageBox } from 'element-plus'
import CategorySave from './CategorySave.vue'

// import type { FormSchema } from '~/components/BmForm'
// import BmForm from '~/components/BmForm'
import { serviceCategoryDelApi, serviceCategoryListApi } from '~/api/service'
import { formatDateMinute } from '~/utils/format'

// import { keyEnter } from '~/utils'

// const model = ref({
//   categoryKey: '',
// })

// const formRef = ref<FormInstance>()

// const schema: FormSchema[] = [

//   {
//     label: '关键词',
//     field: 'categoryKey',
//     component: 'Input',
//     componentProps: {
//       placeholder: '请输入关键词',
//       onKeyup: (evt) => {
//         keyEnter(evt, () => {

//         })
//       },
//     },
//   },
//   {
//     component: 'Button',
//     componentProps: {
//       name: '查询',
//       type: 'primary',
//       onClick: () => {
//         console.log('', model.value)
//       },
//     },

//   },
//   {
//     component: 'Button',
//     componentProps: {
//       name: '重置',
//       onClick: () => {
//         formRef.value?.resetFields()
//       },
//     },

//   },
// ]

// 被选中的一级品类信息
const oneCategoryInfo = ref<any>({})

// 被选中的二级品类信息
const twoCategoryInfo = ref<any>({})

// 全部的品类列表信息
const allCategoryList = ref<any>([])

const categorySaveRef = ref()

// 品类等级列表
const categoryLevelList = ref<any>([
  { level: 0, name: '一级品类', list: [] },
  { level: 1, name: '二级品类', list: [] },
])

// 点击某条品类
function categoryHandler(item, level) {
  if (level)
    twoCategoryInfo.value = item
  else
    oneCategoryInfo.value = item

  if (level + 1 > 1)
    return

  // 二级品类列表赋值
  getTwoCategoryList(item.childList, level)
}

// 新增/编辑品类
function editCategory(type, data, level) {
  let info = {}

  if (type === 'add')
    // 新增
    info = { parentId: (level ? oneCategoryInfo.value?.categoryId : '0') }
  else
    // 编辑
    info = data

  categorySaveRef.value.show({ info, level })
}

// 删除品类
// async function deleteCategory(categoryId, level) {
//   await ElMessageBox.confirm('确认删除该品类？', '提示', { type: 'warning', confirmButtonText: '确认' })
//   await serviceCategoryDelApi({ categoryId })

//   ElMessage.success('操作成功')
//   updateCategoryList(level)
// }

// 获取品类列表
async function getCategoryList() {
  const { data } = await serviceCategoryListApi({ isAll: 1 })
  // 一级品类列表赋值
  categoryLevelList.value[0].list = data
  allCategoryList.value = data
}

// 获取二级品类列表
function getTwoCategoryList(list, level) {
  categoryLevelList.value[level + 1].list = list
}

// 更新品类列表
async function updateCategoryList(level: number) {
  await getCategoryList()
  let list = []
  if (level) {
    allCategoryList.value.forEach((item) => {
      if (item.categoryId === oneCategoryInfo.value?.categoryId)
        list = item.childList
    })
  }
  else {
    list = allCategoryList.value[0].childList
  }
  getTwoCategoryList(list, 0)
}

onMounted(async () => {
  await getCategoryList()
})
</script>

<template>
  <ContentWrap>
    <div class="category">
      <!-- <BmForm ref="formRef" v-model="model" :schema="schema" inline /> -->

      <div class="flex">
        <section
          v-for="v in categoryLevelList"
          :key="v.level" class="w-1/2 border-(1 #f5f5f5 solid)"
        >
          <div class="flex items-center justify-between border-b-(1 #f5f5f5 solid) px-4 py-2">
            <p>{{ v.name }}</p>
            <el-button v-if="!v.level || (v.level && oneCategoryInfo.categoryId)" type="primary" plain @click="editCategory('add', {}, v.level)">
              新增{{ v.name }}
            </el-button>
          </div>
          <ul class="h-[calc(100vh-var(--header-height)-200px)]">
            <li
              v-for="item in v.list"
              :key="item.categoryId"
              class="flex items-center justify-between p-2 px-4" :class="[oneCategoryInfo.categoryId, twoCategoryInfo.categoryId].includes(item.categoryId) ? 'active' : ''"
              @click="categoryHandler(item, v.level)"
            >
              <p class="line-clamp-1 w-full">
                {{ item.categoryName }}
              </p>
              <div class="flex gap-2">
                <i class="i-ep-edit-pen inline-block cursor-pointer" @click.stop="editCategory('edit', item, v.level)" />
                <!-- <i class="i-ep-delete inline-block cursor-pointer" @click.stop="deleteCategory(item.categoryId, v.level)" /> -->
              </div>
            </li>
          </ul>
        </section>
      </div>
    </div>
  </ContentWrap>

  <!-- 新增/编辑品类 -->
  <CategorySave ref="categorySaveRef" @success="updateCategoryList" />
</template>

<style scoped lang="scss">
.active {
    background: #f5f7fa;
    color: #007aff;
}
</style>
