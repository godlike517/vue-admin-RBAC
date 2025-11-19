<script setup lang="ts">
import { ElInput, ElInputNumber, type FormInstance } from 'element-plus'
import { clone } from 'xe-utils'
import { dictCategorySaveApi, dictItemDelApi, dictItemListApi, dictItemSaveApi } from '~/api/dict'
import type { DictCategoryList, DictItemList } from '~/api/dict'
import BmDrawer from '~/components/BmDrawer'
import type { FormSchema } from '~/components/BmForm'
import BmForm from '~/components/BmForm'
import { useViewList } from '~/hooks/useViewList'
import { useAppStore } from '~/store/app'

import { getFormRules } from '~/utils'

const emit = defineEmits(['success'])

const appStore = useAppStore()

const visible = ref(false)

const viewList = useViewList({
  dataListApi: dictItemListApi,
  limit: 999,
})

const formRef = ref<FormInstance>()

const model = ref<Partial<DictCategoryList>>({})

async function submit() {
  try {
    await formRef.value?.validate()

    await dictCategorySaveApi(unref(model))

    emit('success')

    ElMessage.success('操作成功')

    visible.value = false
  }
  catch (error) {

  }
}

const schema: FormSchema[] = [
  {
    label: '字典名称',
    field: 'name',
    component: 'Input',
    formItemProps: {
      rules: getFormRules(['required']),
    },
    componentProps: {
      placeholder: '请输入字典名称',
      maxlength: 50,
    },
  },
  {
    label: '字典类型',
    field: 'type',
    component: 'Input',
    formItemProps: {
      rules: getFormRules(['required']),
    },
    componentProps: {
      placeholder: '请输入字典类型',
      maxlength: 50,
    },
  },
  {
    label: '排序',
    field: 'sort',
    component: 'InputNumber',
    formItemProps: {
      rules: getFormRules(['required']),
    },
    componentProps: {
      placeholder: '请输入排序',
      max: 999999999,
      min:0,
    },
  },
  {
    label: '备注',
    field: 'remark',
    component: 'Input',
    componentProps: {
      type: 'textarea',
    },
  },
  // {
  //   label: '是否删除',
  //   field: 'isDelete',
  //   component: 'Switch',
  //   componentProps: {
  //     inactiveValue: 0,
  //     activeValue: 1,
  //   },
  // },
]

// 字典项编辑
const dictItemEditor = ref<any[]>([])

const dictItemAddMode = ref(false)

const dictItemModel = ref({})

async function dictItemSubmit(row) {
  row.dictCategoryId = viewList.dataForm.dictCategoryId

  await dictItemSaveApi(unref(row))

  viewList.query()

  if (!row.dictItemId) {
    dictItemModel.value = {}
    dictItemAddMode.value = false

    return
  }

  const index = dictItemEditor.value.indexOf(row.dictItemId)

  if (index > -1)
    dictItemEditor.value.splice(index, 1)
}

async function dictItemRemove(row: DictItemList) {
  await dictItemDelApi([row.dictItemId])

  viewList.query()
}

const columns = [
  {
    field: 'label',
    label: '标签',
    width: 90,
    component: ElInput,
    componentProps: {

    },
  },
  {
    field: 'value',
    label: '值',
    width: 90,
    component: ElInput,
  },
  {
    field: 'sort',
    label: '排序',
    width: 90,
    component: ElInputNumber,
  },
  {
    label: '操作',
    actions: true,
    width: 120,
  },
]

function closedHandler() {
  model.value = {}
  dictItemEditor.value = []
  dictItemAddMode.value = false
  dictItemModel.value = {}

  appStore.getDictInfo()
}

function show({ data }: Recordable = {}) {
  visible.value = true
  formRef.value?.clearValidate()

  if (!data)
    return

  model.value = clone(data, true)

  viewList.dataForm.dictCategoryId = data.dictCategoryId
  viewList.getDataList()
}

defineExpose({
  show,
})
</script>

<template>
  <BmDrawer
    v-model="visible"
    title="字典配置"
    @cancel="visible = false"
    @confirm="submit()"
    @closed="closedHandler"
  >
    <BmForm
      ref="formRef"
      v-model="model"
      :schema="schema"
      label-position="top"
    />

    <div v-if="model.dictCategoryId">
      <div class="mb-4 flex justify-between">
        <div class="text-4 font-bold">
          字典项
        </div>
        <BmButton
          v-if="!dictItemAddMode"
          type="primary"
          size="small"
          @click="dictItemAddMode = true"
        >
          添加项
        </BmButton>
      </div>

      <table class="w-full">
        <thead>
          <tr>
            <th
              v-for="(item, index) in columns"
              :key="index"
              :width="item.width"
            >
              {{ item.label }}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="row in viewList.dataList"
            :key="row.dictItemId"
          >
            <td
              v-for="(item, index) in columns"
              :key="index"
            >
              <div class="flex-center">
                <div v-if="item.actions">
                  <BmButton
                    v-if="dictItemEditor.includes(row.dictItemId)"
                    link
                    type="primary"
                    @click="dictItemSubmit(row)"
                  >
                    保存
                  </BmButton>
                  <BmButton
                    v-else
                    link
                    type="primary"
                    @click="() => dictItemEditor.push(row.dictItemId)"
                  >
                    编辑
                  </BmButton>
                  <BmButton
                    link
                    type="primary"
                    @click="dictItemRemove(row)"
                  >
                    删除
                  </BmButton>
                </div>
                <div v-else class="p-1">
                  <component
                    :is="item.component"
                    v-if="item.component && dictItemEditor.includes(row.dictItemId)"
                    v-model="row[item.field as string]"
                    size="small"
                  />
                  <span v-else>{{ row[item.field as string] }}</span>
                </div>
              </div>
            </td>
          </tr>

          <!-- add -->
          <tr v-if="dictItemAddMode">
            <td
              v-for="(item, index) in columns"
              :key="index"
            >
              <div class="flex-center">
                <div v-if="item.actions">
                  <BmButton
                    link
                    type="primary"
                    @click="dictItemSubmit(dictItemModel)"
                  >
                    保存
                  </BmButton>
                  <BmButton
                    link
                    type="primary"
                    @click="() => {
                      dictItemAddMode = false
                      dictItemModel = {}
                    }"
                  >
                    取消
                  </BmButton>
                </div>
                <div v-else class="p-1">
                  <component
                    :is="item.component"
                    v-model="dictItemModel[item.field as string]"
                    size="small"
                  />
                </div>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </BmDrawer>
</template>

<style scoped>

</style>
