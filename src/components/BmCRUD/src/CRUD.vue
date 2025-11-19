<script setup lang="tsx">
import type { PropType } from 'vue'
import { ElMessageBox, type FormInstance } from 'element-plus'
import { clone, isBoolean, isUndefined, pick } from 'xe-utils'
import type { FieldSchema } from './types'
import type { TableColumn } from '~/components/BmTable'
import BmTable from '~/components/BmTable'

import BmForm from '~/components/BmForm'
import BmDrawer from '~/components/BmDrawer'
import { useViewList } from '~/hooks/useViewList'
import BmButtonVue from '~/components/BmButton.vue'

const props = defineProps({
  modelValue: Object,

  fields: {
    type: Array as PropType<FieldSchema[]>,
    default: () => [],
  },

  idKey: {
    type: String,
    required: true,
  },

  tableApi: Function as PropType<HttpHandler>,
  tableData: Array,
  tableSelection: Boolean,

  tableActions: Array,
  tableActionsPosition: {
    type: String as PropType<'left' | 'right'>,
    default: 'left',
  },

  tablePage: {
    type: Boolean,
    default: true,
  },
  tableDataForm: Object,

  readApi: Function as PropType<HttpHandler>,
  readMethod: Function,

  updateApi: Function as PropType<HttpHandler>,

  updateMethod: Function,

  beforeDelete: Function,
  deleteApi: Function as PropType<HttpHandler>,
  deleteMethod: Function,

  tableActiconlabel: {
    type: String,
    default: '操作',
  },
})

const emit = defineEmits(['update:modelValue', 'cancel', 'confirm', 'create', 'read', 'update', 'delete'])

const _fields = computed(() => clone(props.fields, true))

type CrudMode = 'create' | 'read' | 'update'

const crudMode = ref<CrudMode>('create')

// table
const tableViewList = useViewList({
  dataListApi: props.tableApi,
  dataListIsPage: props.tablePage,
  dataForm: props.tableDataForm,
})
if (props.tableApi)
  tableViewList.query()

// 表格操作
const actions = computed(() => {
  const actions: any[] = []

  if (props.readApi) {
    actions.push({
      name: '查看',
      onClick: (scope) => {
        crudMode.value = 'read'
        readHandler(scope)
      },
    })
  }

  if (props.updateApi && (props.readApi || props.readMethod)) {
    actions.push({
      name: '编辑',
      onClick: (scope) => {
        crudMode.value = 'update'
        readHandler(scope)
      },
    })
  }

  if (props.deleteApi) {
    actions.push({
      name: '删除',
      onClick: (scope) => {
        deleteHandler(scope)
      },
    })
  }

  // 自定义操作按钮
  if (props.tableActions) {
    if (props.tableActionsPosition === 'left')
      return [...props.tableActions, ...actions]
    else
      return [...actions, ...props.tableActions]
  }

  return actions
})

// 表格列
const tableColumns = computed(() => {
  // 多选
  const selection = props.tableSelection
    ? [{
        type: 'selection',
      }]
    : []

  // 列
  const columns = _fields.value
    .filter(item => isUndefined(item.column) ? true : item.column)
    .map((item) => {
      return {
        ...pick(item, ['field', 'label']),
        ...(isBoolean(item?.column) ? {} : item.column),
      }
    })

  const _actions = [
    {
      if: () => actions.value?.length,
      label: props.tableActiconlabel,
      buttonList: actions.value,
      width: '200px',
      align: 'center',
      fixed: 'right',
    },
  ]

  return [
    ...selection,
    ...columns,
    ..._actions,
  ] as TableColumn[]
})

// search
const searchFormRef = ref<FormInstance>()

const searchShemas = computed(() => {
  const _fields = clone(props.fields, true)

  return [
    ..._fields
      .filter(item => isUndefined(item.search) ? item.schema : item.search)
      .map((item) => {
        const schema: any = {}

        if (item.schema && !isBoolean(item.schema)) {
          schema.component = item.schema.component
          schema.componentProps = item.schema?.componentProps ?? {}
          schema.componentProps.placeholder = item.label
        }
        return {
          field: item.field,
          ...schema,
          ...(isBoolean(item?.search) ? {} : item.search),
        }
      }),

    // actions
    {
      formItemProps: {
        style: {
          'grid-column-end': -1,
          'justify-self': 'end',
        },
      },
      component: () => (
        <div>
          <BmButtonVue
            type="primary"
            onClick={() => {
              tableViewList.getDataList()
            }}
          >
            查询
          </BmButtonVue>
          <BmButtonVue
            onClick={() => {
              searchFormRef.value?.resetFields()
              tableViewList.getDataList()
            }}
          >
            重置
          </BmButtonVue>

        </div>
      ),
    },

  ]
})

// crud
const crudModes = {
  create: {
    title: '新增',
  },
  read: {
    title: '查看',
  },
  update: {
    title: '编辑',
  },
}

const crudFormRef = ref<FormInstance>()

const crudVisible = ref(false)

const _crudModel = ref({})
const crudModel = computed({
  get: () => {
    return props?.modelValue ?? _crudModel.value
  },
  set: () => {},
})

const crudSchema = computed(() => {
  const _fields = clone(props.fields, true)

  return [
    ..._fields
      .filter(item => item.schema)
      .map((item) => {
        return {
          ...pick(item, ['field', 'label']),
          ...(isBoolean(item?.schema) ? {} : item.schema),

        }
      }),
  ]
})

// create
function createHandler() {
  crudMode.value = 'create'

  crudVisible.value = true

  emit('create')
}

// read
async function readHandler(scope) {
  crudVisible.value = true

  let data: any

  if (props.readApi) {
    const res = await props.readApi({ [props.idKey]: scope.row[props.idKey] })
    data = res.data
  }

  if (props.readMethod)
    data = props.readMethod(clone(pick(scope, ['row', 'column', '$index']), true))

  if (props?.modelValue)
    crudModel.value = data
  else
    _crudModel.value = data

  emit('read')
}

// update
async function updateHandler() {
  try {
    await crudFormRef.value?.validate()

    if (props.updateApi)
      await props.updateApi(unref(crudModel))

    crudVisible.value = false

    ElMessage.success('操作成功')

    tableViewList.query()
  }
  catch (error) {

  }

  emit('update')
}

// delete
async function deleteHandler(scope) {
  try {
    await ElMessageBox.confirm('确认要删除吗？', '提示', { type: 'warning', confirmButtonText:'确认' })

    let data = { [props.idKey]: scope.row[props.idKey] }

    if (props.beforeDelete)
      data = props.beforeDelete(data)

    if (props.deleteApi)
      await props.deleteApi(data)

    ElMessage.success('操作成功')

    tableViewList.query()
  }
  catch (error) {

  }

  emit('delete', scope)
}

function crudCancel() {
  crudVisible.value = false
}

function crudClosed() {
  crudFormRef.value?.resetFields()
  crudModel.value = {}
  _crudModel.value = {}
}

defineExpose({
  ...reactive({
    dataList: tableViewList.dataList,
    dataForm: tableViewList.dataForm,
  }),
  query: tableViewList.query,
  getDataList: tableViewList.getDataList,

  crudModel,
})
</script>

<template>
  <div>
    <div
      v-if="searchShemas.length > 1"
      class="mb-4"
    >
      <BmForm
        ref="searchFormRef"
        v-model="tableViewList.dataForm"
        :schema="searchShemas"
        class="search-form grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-4"
      />
    </div>

    <div v-if="props.updateApi" class="mb-4 flex justify-end">
      <BmButton
        type="primary"
        @click="createHandler()"
      >
        新增
      </BmButton>
    </div>

    <BmTable
      v-model:current-page="tableViewList.page"
      v-model:page-size="tableViewList.limit"
      :total="tableViewList.total"
      :loading="tableViewList.loading"
      :data="props?.tableData ?? tableViewList.dataList"
      :columns="tableColumns"
      :schema="searchShemas"
      :row-key="props.idKey"
    />

    <BmDrawer
      v-model="crudVisible"
      :title="crudModes[crudMode]?.title"
      @closed="crudClosed"
      @cancel="crudCancel"
      @confirm="updateHandler"
    >
      <BmForm
        ref="crudFormRef"
        v-model="crudModel"
        :schema="crudSchema"
        :disabled="crudMode === 'read'"
        label-position="top"
      />
    </BmDrawer>
  </div>
</template>

<style scoped lang="scss">
.search-form {
  :deep(.el-form-item) {
    margin: 0;
  }
}
</style>
