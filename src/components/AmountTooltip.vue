<script setup lang="ts">
const props = defineProps({
  // 信息
  info: {
    type: Object,
    default: () => {},
  },
  // 图标大小设置
  size: {
    type: String,
    default: '16px',
  },
  // 金额类型：0=项目实际消费；1=订单实际收入
  amountType: {
    type: Number,
    default: 0,
  },
})

const list = ref<any[]>([])

// 项目实际消费数据
const projectActualAmountList = ref<any[]>([
  {
    label: '项目金额：',
    value: 'serviceTotalAmount',
    children: [
      { label: '服务单价：', value: 'serviceUnitAmount' },
      { label: '服务人数：', value: 'peopleCount' },
    ],
  },
  { label: '打赏总额：', value: 'awardTotalAmount', children: [] },
  { label: '服务总扣款：', value: 'serviceDeductTotalAmount', children: [] },
  { label: '项目退款：', value: 'refundAmount', children: [] },
])

// 订单实际收入数据
const orderActualAmountList = ref<any[]>([
  { label: '服务单价：', value: 'serviceUnitAmount', children: [] },
  { label: '打赏金额：', value: 'awardAmount', children: [] },
  { label: '服务扣款：', value: 'serviceDeductAmount', children: [] },
  { label: '订单退款：', value: 'orderRefundAmount', children: [] },
])

// 金额列表
const amountList = computed((): any[] => {
  const arr: any[] = []

  // 根据金额类型，展示不同的弹框内容
  switch (props.amountType) {
    case 0:
      // 项目实际消费
      list.value = projectActualAmountList.value
      break
    case 1:
      // 订单实际收入
      list.value = orderActualAmountList.value
      break
  }

  // 组装数据
  list.value.forEach((item: any) => {
    // 初始化一级数据
    let obj: any = {}
    const value = props.info[item.value] || 0
    if (value && value !== 0 && value !== '0.00') {
      obj = {
        value,
        label: item.label,
        children: [],
      }
      arr.push(obj)
    }
    if (item.children && item.children.length) {
      item.children.forEach((child) => {
        // 初始化二级数据
        const subValue = props.info[child.value] || 0
        if (subValue && subValue !== 0 && subValue !== '0.00') {
          obj.children.push({
            label: child.label,
            value: subValue,
          })
        }
      })
    }
  })

  return arr
})
</script>

<template>
  <!-- 自定义金额明细组件 -->
  <div style="display: inline-block">
    <div v-if="amountList.length > 0" class="m-l-1 m-r-1 flex items-center">
      <ElTooltip
        placement="top"
        popper-class="w-60"
      >
        <template #content>
          <div class="text-3.5">
            <div
              v-for="(item, index) in amountList"
              :key="index"
            >
              <!-- 一级金额 -->
              <div class="flex justify-between leading-loose">
                <div>{{ item.label }}</div>
                <div class="text-right">
                  {{ item.value || 0 }}元
                </div>
              </div>
              <!-- 二级金额 -->
              <div
                v-if="item.children.length > 0"
                class="relative"
              >
                <div>
                  <div class="absolute z-1 h-full w-full rd-1 bg-#ffffff op-20" />
                  <div class="relative z-5 p-2 text-3">
                    <div
                      v-for="(item1, index1) in item.children"
                      :key="index1"
                      class="flex justify-between leading-normal"
                    >
                      <div>{{ item1.label }}</div>
                      <div>{{ item1.value || 0 }}{{ item1.label === '服务人数：' ? '人' : '元' }}</div>
                    </div>
                  </div>
                </div>
                <div class="pop-triangle absolute right-4 h-0 w-0 border-width-6 b-transparent b-solid op-20 -top-3" />
              </div>
            </div>
            <div v-if="!props.amountType" class="flex justify-between c-#ffb23e leading-loose">
              <div>实际消费：</div>
              <div class="text-right">
                {{ props.info.actualExpendAmount }}元
              </div>
            </div>
            <div v-else class="flex justify-between c-#ffb23e leading-loose">
              <div>实际收入：</div>
              <div class="text-right">
                {{ props.info.actualIncomeAmount }}元
              </div>
            </div>
          </div>
        </template>
        <i
          class="i-ep-question-filled"
          :style="{ fontSize: props.size, lineHeight: props.size }"
        />
      </ElTooltip>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.pop-triangle{
  border-bottom-color: #fff!important;
}
</style>
