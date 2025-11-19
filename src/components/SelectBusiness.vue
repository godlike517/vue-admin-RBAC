<script setup lang="ts">
import BmDialog from './BmDialog'
import { useViewList } from '~/hooks/useViewList'
import { businessListApi } from '~/api/business'
import type { BusinessList } from '~/api/business/types'

const props = defineProps({
  title: {
    type: String,
    default: '选择商家',
  },

  multiple: {
    type: Boolean,
    default: true,
  },
})

const visible = ref(false)

// 商家列表
const viewList = useViewList({
  dataListApi: businessListApi,
  limit: 20,
})

const current = ref<BusinessList[]>([])
const currentId = computed(() => current.value.map(item => item.businessId))

function itemClick(item: BusinessList) {
  // 单选
  if (!props.multiple) {
    current.value = [item]
    return
  }

  const is = currentId.value.includes(item.businessId)

  if (is)
    current.value = current.value.filter(i => i.businessId !== item.businessId)
  else
    current.value = [...current.value, item]
}

function show() {
  visible.value = true
}

defineExpose({
  show,
})

viewList.query()
</script>

<template>
  <BmDialog
    v-model="visible"
    :title="props.title"
  >
    <div class="w-full flex gap-4">
      <!-- left -->
      <div class="flex flex-1 flex-col gap-4">
        <div>选择：</div>
        <ElInput placeholder="搜索商家" />

        <ElScrollbar>
          <ul class="flex flex-col gap-1">
            <li
              v-for="item in viewList.dataList"
              :key="item.businessId"
            >
              <div
                class="flex cursor-pointer items-center gap-2"
                @click="itemClick(item)"
              >
                <div class="flex-shrink-0">
                  <ElCheckbox
                    v-if="props.multiple"
                    :key="+currentId.includes(item.businessId)"
                    :checked="currentId.includes(item.businessId)"
                  />
                  <ElRadio
                    v-else
                    :model-value="currentId[0]"
                    :label="item.businessId"
                  >
                    {{ }}
                  </ElRadio>
                </div>

                <div class="flex-grow">
                  <span class="line-clamp-1">{{ `${item.businessName}/${item.contactPhone}` }}</span>
                </div>
              </div>
            </li>
          </ul>
        </ElScrollbar>

        <div class="flex-center">
          <ElPagination
            v-model:current-page="viewList.page"
            v-model:page-size="viewList.limit"
            :total="viewList.total"
            layout=" prev, pager, next"
          />
        </div>
      </div>

      <!-- right -->
      <div class="flex-1">
        <ElScrollbar max-height="50vh">
          <ul class="grid grid-(cols-[repeat(auto-fill,1fr)] gap-2)">
            <li
              v-for="item in current"
              :key="item.businessId"
            >
              <ElTag
                closable
                disable-transitions
                @close="itemClick(item)"
              >
                {{ `${item.businessName}/${item.contactPhone}` }}
              </ElTag>
            </li>
          </ul>
        </ElScrollbar>
      </div>
    </div>
  </BmDialog>
</template>

<style scoped>

</style>
