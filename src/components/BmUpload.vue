<script setup lang="ts">
import { useFileDialog } from '@vueuse/core'
import { isNumber, isString, uniqueId } from 'xe-utils'
import { getFilenameExtension } from '~/utils'
import { uploadApi } from '~/api/common'

const props = defineProps({
  modelValue: {
    type: String as PropType<string | string[]>,
    default: '',
  },
  valueFormat: {
    type: String as PropType<'string' | 'array'>,
    default: 'string',
  },
  limit: {
    type: Number,
    default: 1,
  },
  multiple: Boolean,
  accept: {
    type: String,
    default: '.jpg, .jpeg, .png, .webp',
  },
  maxSize: {
    type: Number,
    default: 20,
  },
  beforeRemove: Function as PropType<() => boolean | Promise<boolean>>,
})

const emit = defineEmits(['update:modelValue'])

const { onChange, open } = useFileDialog()

function chooseFile() {
  open({
    reset: true,
    multiple: props.multiple,
    accept: props.accept,
  })
}

const _fileList = ref<any[]>([])

const fileList = computed<string[]>({
  get: (): string[] => {
    if (!props.modelValue) {
      _fileList.value = []
      return []
    }

    const value = isString(props.modelValue) ? props.modelValue.split(',') : props.modelValue as string[]

    _fileList.value = value

    return value
  },
  set: value => props.valueFormat === 'string'
    ? emit('update:modelValue', value.join(','))
    : emit('update:modelValue', value),
})

function updateFileList(data) {
  if (isNumber(data))
    _fileList.value.splice(data, 1)
  else
    _fileList.value.push(data)

  fileList.value = _fileList.value
}

onChange((files) => {
  if (!files?.length)
    return

  if ((files.length + fileList.value.length) > props.limit)
    return

  Array.from(files).forEach((file) => {
    const type = getFilenameExtension(file.name)

    if (!props.accept.includes(type)) {
      ElMessage.error(`文件格式必须是：${props.accept}`)
      return
    }

    if (file.size > (props.maxSize * 1024 * 1024)) {
      ElMessage.error(`文件大小不能超过${props.maxSize}MB`)
      return
    }

    const uid = `${Date.now()}${uniqueId()}`

    const FD = new FormData()

    FD.append('title', `${uid}.${type}`)
    FD.append('name', file.name)
    FD.append('file', file)

    uploadApi(FD)
      .then((res) => {
        updateFileList(res.data.url)
      })
  })
})

async function removeHandler(index: number) {
  try {
    if (props.beforeRemove) {
      const is = await props.beforeRemove()
      if (!is)
        return
    }

    updateFileList(index)
  }
  catch (error) {
    console.error(error)
  }
}

const imageViewerVisible = ref(false)
const imageViewerIndex = ref(0)

function imageViewerShow(index) {
  imageViewerIndex.value = index
  imageViewerVisible.value = true
}

function imageViewerClose() {
  imageViewerVisible.value = false
  imageViewerIndex.value = 0
}
</script>

<template>
  <div>
    <ul class="upload">
      <li
        v-for="(item, index) in fileList"
        :key="index"
      >
        <slot :index="index" :item="item" :on-viewer="imageViewerShow" :on-remove="removeHandler">
          <div class="upload-list-item">
            <img :src="item" class="h-full w-full object-cover">
            <span class="upload-list-item__mask space-x-4">
              <i class="i-ep-zoom-in" @click="imageViewerShow(index)" />
              <i class="i-ep-delete" @click="removeHandler(index)" />
            </span>
          </div>
        </slot>
      </li>
      <li v-if="fileList.length < props.limit">
        <slot name="upload" :on-choose-file="chooseFile">
          <div class="upload-card" @click="chooseFile()">
            <i class="i-ep-plus" />
          </div>
        </slot>
      </li>
    </ul>

    <ElImageViewer v-if="imageViewerVisible" :url-list="fileList" :initial-index="imageViewerIndex" @close="imageViewerClose" />
  </div>
</template>

<style scoped lang="scss">
.upload {
  --upload-size: 120px;
  display: flex;
  flex-wrap:  wrap;
  gap: 8px;

  .upload-list-item {
    position: relative;
    overflow: hidden;
    background-color: var(--el-fill-color-blank);
    border: 1px solid var(--el-border-color);
    border-radius: 6px;
    box-sizing: border-box;
    width: var(--upload-size);
    height: var(--upload-size);
    padding: 0;
    display: inline-flex;

    .upload-list-item__mask {
      position: absolute;
      width: 100%;
      height: 100%;
      left: 0;
      top: 0;
      cursor: default;
      display: inline-flex;
      justify-content: center;
      align-items: center;
      color: #fff;
      opacity: 0;
      font-size: 20px;
      background-color: var(--el-overlay-color-lighter);
      transition: opacity var(--el-transition-duration);

      &:hover {
        opacity: 1;
      }

      & > i {
        cursor: pointer;
      }
    }
  }

  .upload-card {
    background-color: var(--el-fill-color-lighter);
    border: 1px dashed var(--el-border-color-darker);
    border-radius: 6px;
    box-sizing: border-box;
    width: var(--upload-size);
    height: var(--upload-size);
    cursor: pointer;
    vertical-align: top;
    display: inline-flex;
    justify-content: center;
    align-items: center;

    &:hover {
      border-color: var(--el-color-primary);
      color: var(--el-color-primary);
    }
  }
}
</style>
