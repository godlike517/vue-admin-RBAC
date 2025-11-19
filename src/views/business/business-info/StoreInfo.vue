<script setup lang="ts">
import StoreAccountList from './StoreAccountList.vue'
import { businessShopListApi, businessShopStatisticApi } from '~/api/business'
import { useViewList } from '~/hooks/useViewList'

const route = useRoute()

const businessId = computed(() => route.query.id as string)

const storeAccountListRef = ref()

// 打开店铺账号列表
function storeAccount(businessShopId: string){
  storeAccountListRef.value.show(businessShopId)
}

// 获取店铺统计信息
const businessShopStatistic = ref()
async function getBusinessShopStatistic() {
  const { data } = await businessShopStatisticApi({ businessId: businessId.value })
  businessShopStatistic.value = data
}

// 获取店铺列表
const viewList = useViewList({
  dataListApi: businessShopListApi,
  dataForm: {
    businessId: businessId.value
  }
})

onMounted(() => {
  if (businessId.value){
    viewList.query()
    getBusinessShopStatistic()
  }
})
</script>

<template>
  <ContentWrap>
   <p>统计：共计<span>{{ businessShopStatistic?.businessShopCount }}</span>个门店，<span>{{ businessShopStatistic?.businessAccountCount }}</span>个员工账号（加入多个门店的账号仅计算一次）</p>

   <div v-if="viewList.total" class="mt-6">
    <ul class="flex flex-wrap gap-4">
      <li class="w-75 border-(1 #f5f5f5 solid) rd-1" v-for="(item, index) in viewList.dataList" :key="index">
        <p class="px-4 py-2 border-b-(1 #f5f5f5 solid)">{{ item.name }}</p>
        <div class="p-3">
          <div class="flex justify-between">
            <section class="text-3 mb-2 w-1/2">
              <p class="c-gray pb-1">店长</p>
              <p>{{ item.mainBusinessAccountName }}</p>
            </section>
            <section class="text-3 mb-2 w-1/2">
              <p class="c-gray pb-1">店铺账号</p>
              <el-link type="primary" :underline="false" @click="storeAccount(item.businessShopId)"><span class="text-3">{{ item.businessAccountCount }}个</span></el-link>
            </section>
          </div>
          <section class="text-3 mb-2">
            <p class="c-gray pb-1">店铺地区</p>
            <p class="break-all">{{ item.province }}{{ item.city }}{{ item.area }}</p>
          </section>
          <section class="text-3 mb-2">
            <p class="c-gray pb-1">详细地址</p>
            <p class="break-all">{{ item.pointDetailAddress }}{{ item.address }}</p>
          </section>
        </div>
      </li>
    </ul>

    <div class="mt-6">
      <el-pagination
        v-model:current-page="viewList.page"
        v-model:page-size="viewList.limit"
        :page-sizes="[10, 20, 30, 40, 50, 100]"
        layout="sizes, prev, pager, next, jumper"
        :total="viewList.total"
      />
    </div>
   </div>
   
   <div v-else class="c-gray line-height-20 text-center">
    暂无数据
   </div>
  </ContentWrap>

  <!-- 店铺账号列表 -->
  <StoreAccountList ref="storeAccountListRef" />
</template>

<style scoped>

</style>
