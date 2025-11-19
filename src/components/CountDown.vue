<script setup lang="ts">
const props = defineProps({
  times: {
    type: Number,
    default: 0,
  },
  isMaxHour: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['countdown'])

const day = ref<number | string>(0)
const hour = ref<number | string>(0)
const min = ref<number | string>(0)
const second = ref<number | string>(0)
const downTimes = ref<number>(0)
const timer = ref<any>(null)

watch(() => props.times, (newVal) => {
  if (newVal > 0)
    downTimes.value = props.times
}, { immediate: true, deep: true })

// 获取待接单剩余倒计时：小时数
const getWaitOrderHour = computed(() => {
  return day.value ? Math.floor(downTimes.value / 1000 / 60 / 60) : hour.value
})

// 初始化倒计时
function initCountdown() {
  timer.value = setInterval(() => {
    if (downTimes.value > 0) {
      downTimes.value -= 1000
      formatTime()
    }
    else {
      emit('countdown')
      clearInterval(timer.value)
    }
  }, 1000)
}

// 剩余倒计时
function formatTime() {
  if (downTimes.value >= 0) {
    // 天
    day.value = Math.floor(downTimes.value / 1000 / 60 / 60 / 24)
    // 小时
    const h = Math.floor((downTimes.value / 1000 / 60 / 60) % 24)
    hour.value = h < 10 ? `0${h}` : h
    // 分钟
    const m = Math.floor((downTimes.value / 1000 / 60) % 60)
    min.value = m < 10 ? `0${m}` : m
    // 秒
    const s = Math.floor((downTimes.value / 1000) % 60)
    second.value = s < 10 ? `0${s}` : s
  }
  else {
    day.value = 0
    hour.value = 0
    min.value = 0
    second.value = 0
  }
}

onMounted(() => {
  initCountdown()
})
</script>

<template>
  <!-- 倒计时 -->
  <div v-show="props.times > 0">
    <span
      v-if="day > 0 && !props.isMaxHour"
      class="inline-block rd-1 bg-#ffeef1 p-1 c-#c9213b"
    >{{ day }}天</span>

    <span class="inline-block rd-1 bg-#ffeef1 p-1 c-#c9213b">{{ props.isMaxHour ? getWaitOrderHour : hour }}</span>
    时
    <span class="inline-block rd-1 bg-#ffeef1 p-1 c-#c9213b">{{ min }}</span>
    分
    <span class="inline-block rd-1 bg-#ffeef1 p-1 c-#c9213b">{{ second }}</span>
  </div>
</template>

  <style scoped>

  </style>
