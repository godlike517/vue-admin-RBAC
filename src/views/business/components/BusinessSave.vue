<script setup lang="ts">
import { ElMessage } from 'element-plus'
import type { FormInstance } from 'element-plus'
import Axios from 'axios'
import AMap from '~/components/AMap.vue'
import BmDrawer from '~/components/BmDrawer'
import type { FormSchema } from '~/components/BmForm'
import BmForm from '~/components/BmForm'
import BmUpload from '~/components/BmUpload.vue'
import { getFormRules } from '~/utils'
import { businessSaveApi } from '~/api/business'
import { areaNameToCode } from '~/utils/index'
import { areaAmapListTreeApi } from '~/api/area'

const emit = defineEmits(['success'])

const aMapRef = ref()

const dialogTitle = ref('新增商家')

const workPlaceList = ref([] as any)
const loading = ref(false)
const marker = ref({} as any)

const areaTree = ref([])
async function getAreaTree() {
  const { data } = await areaAmapListTreeApi({ level: 2 })

  areaTree.value = data

  // 只保留省市
}
getAreaTree()

const visible = ref(false)

const formRef = ref<FormInstance>()

const model = ref({} as any)

async function submit() {
  try {
    await formRef.value?.validate()
    const { data } = await businessSaveApi(model.value)
    visible.value = false
    ElMessage.success('操作成功')
    emit('success', data)
  }
  catch (error) {

  }
}

const schema = computed<FormSchema[]>(() => [
  {
    field: 'headUrl',
    label: '商家LOGO',
    formItemProps: {
      // rules: getFormRules(['required']),
    },
    component: BmUpload,
  },
  {
    field: 'license',
    label: '营业执照',
    component: BmUpload,
  },
  {
    field: 'businessName',
    label: '商家名称',
    formItemProps: {
      rules: getFormRules(['required']),
    },
    component: 'Input',
    componentProps: {
      placeholder: '请输入',
      maxlength: 50,
      showWordLimit: true,
    },
  },
  {
    field: 'contacts',
    label: '联系人',
    formItemProps: {
      rules: getFormRules(['required']),
    },
    component: 'Input',
    componentProps: {
      placeholder: '请输入',
      maxlength: 20,
      showWordLimit: true,
    },
  },
  {
    field: 'contactPhone',
    label: '联系方式',
    formItemProps: {
      rules: getFormRules(['required', 'number']),
    },
    component: 'Input',
    componentProps: {
      maxlength: 20,
      placeholder: '请输入',
      showWordLimit: true,
    },
  },
  {
    field: 'provinceCode,cityCode',
    label: '所在地区',
    formItemProps: {
      // rules: getFormRules(['required']),
    },
    component: 'Cascader',
    componentProps: {
      options: areaTree.value,
      placeholder: '请输入',
      props: {
        label: 'areaName',
        value: 'areaId',
      },
      filterable: true,
      clearable: true,
      style: {
        width: '100%',
      },
      onChange: (val) => {
        resetMapForm()
        if (val)
          aMapRef.value?.setCenter(val[1])
      },
    },
  },
  {
    field: 'pointAddress',
    label: '选择地点',
    formItemProps: {
      rules: getFormRules(['required']),
    },
    // if: () => {
    //   return model.value?.cityCode
    // },
  },
  {
    field: 'address',
    label: '详细地址',
    formItemProps: {
      rules: getFormRules(['required']),
    },
    component: 'Input',
    componentProps: {
      placeholder: '请输入',
      maxlength: 50,
      showWordLimit: true,
    },
    // if: () => {
    //   return model.value?.cityCode
    // },
  },

])

function remoteMethod(keywords) {
  if (!keywords)
    return
  Axios.get('https://restapi.amap.com/v3/place/text', {
    params: {
      key: 'fc3a9899ddbd100df2f18cd65e39568e',
      keywords,
      city: model.value.cityCode,
      citylimit: true,
      extensions: 'all',

    },
  })
    .then(({ data }) => {
      workPlaceList.value = data.pois
    })
    .finally(() => {

    })
}

function workPlaceChange(val) {
  if (!val)
    return

  const index = workPlaceList.value.findIndex(item => item.name === val)
  const value = workPlaceList.value[index]

  model.value.latitude = +value.location.split(',')[1]
  model.value.longitude = +value.location.split(',')[0]
  model.value.pointAddress = value.name
  model.value.pointDetailAddress = value.address

  // 更新省市区以高德地图为准
  model.value.province = value.pname
  model.value.city = value.cityname
  model.value.area = value.adname

  // 更新标记
  marker.value = {
    position: value.location,
    title: value.name,
  }
}

function resetMapForm() {
  model.value.address = ''
  model.value.latitude = ''
  model.value.longitude = ''
  model.value.pointAddress = ''
  model.value.pointDetailAddress = ''
  marker.value = {
    position: '',
    title: '',
  }
  workPlaceList.value = []
}

function closedHandler() {
  formRef.value?.resetFields()
  resetMapForm()
}

async function show({ title, info }) {
  if (info) {
    Object.assign(model.value, info)

    model.value.provinceCode = await areaNameToCode(info.province, 'province')

    // todo: 后端area/amap/list/tree接口未更改 省市回显失败
    model.value.cityCode = await areaNameToCode(info.city, 'city')

    marker.value = {
      position: `${info.longitude},${info.latitude}`,
      title: info.pointAddress,
    }
  }

  if (title)
    dialogTitle.value = title

  visible.value = true
}

defineExpose({
  show,
})
</script>

<template>
  <BmDrawer
    v-model="visible"
    :title="dialogTitle"
    @closed="closedHandler"
    @cancel="visible = false"
    @confirm="submit()"
  >
    <BmForm
      ref="formRef"
      v-model="model"
      :schema="schema"
      label-position="top"
      layout
      :row-props="{ gutter: 24 }"
      :col-props="{ span: 12 }"
    >
      <template #pointAddress>
        <!-- @clear="clearFormData" -->
        <ElSelect
          v-model="model.pointAddress"
          class="w-full"
          filterable
          clearable
          remote
          reserve-keyword
          placeholder="请输入关键词"
          :remote-method="remoteMethod"
          :loading="loading"
          @change="workPlaceChange"
          @clear="resetMapForm"
        >
          <ElOption
            v-for="(item, index) in workPlaceList"
            :key="index"
            :label="item.name"
            :value="item.name"
            style="height: auto; width: 260px"
          >
            <div class="p-b-2 p-t-2 leading-normal">
              <div class="line-clamp-1 text-3.5">
                {{ item.name }}
              </div>
              <div class="line-clamp-1 text-3">
                {{ item.address }}
              </div>
            </div>
          </ElOption>
        </ElSelect>
      </template>
    </BmForm>

    <!-- map -->
    <AMap
      v-if="model.cityCode"
      ref="aMapRef"
      :position="marker.position"
      :title="marker.title"
      :city="model.city"
    />
  </BmDrawer>
</template>

<style scoped lang="scss">

</style>
