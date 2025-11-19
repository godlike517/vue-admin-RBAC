<script setup lang="ts">
import dayjs from 'dayjs'
import { ClickOutside as vClickOutside } from 'element-plus'

function getDateList(start: dayjs.ConfigType, end: dayjs.ConfigType, step: number, format = 'YYYY-MM-DD HH:mm:ss'): string[] {
  const result: string[] = []

  const startTimestamp = dayjs(start).valueOf()
  const endTimestamp = dayjs(end).valueOf()

  for (let i = startTimestamp; i <= endTimestamp; i += (step * 1000))
    result.push(dayjs(i).format(format))

  return result
}

const dateList = getDateList(new Date(2000, 1, 1, 9, 30), new Date(2000, 1, 1, 18), 30 * 60, 'HH:mm')

const mousedown = ref(false)
const mouseup = ref(true)

// 方向 1 right -1 left
const direction = ref(0)

const disabledIndexList = ref<number[]>([5, 10])
const activeIndexList = ref<number[]>([])

const min = ref(0)
const max = ref(0)

function mousedownHandler(index) {
  if (disabledIndexList.value.includes(index))
    return

  activeIndexList.value = [index]

  // 判断可选最大最小
  let tempMin = 0
  let tempMax = dateList.length - 1

  disabledIndexList.value.forEach((v) => {
    if (index > v && v > tempMin)
      tempMin = v
    else if (index < v && v < tempMax)
      tempMax = v
  })

  min.value = tempMin === 0 ? 0 : tempMin + 1
  max.value = tempMax === dateList.length - 1 ? dateList.length - 1 : tempMax - 1
}

function mouseupHandler() {

}

function mouseenterHandler(index) {
  if (!mousedown.value)
    return

  direction.value = (activeIndexList.value?.at(-1) || 0) > index ? -1 : 1

  if (!activeIndexList.value.includes(index)) {
    // 可选范围限制
    if (index > max.value || index < min.value)
      return

    // 处理间隔选择
    const firstIndex = activeIndexList.value[0]
    const lastIndex = activeIndexList.value?.at(-1) || 0
    if (direction.value > 0 && index !== lastIndex + 1) {
      activeIndexList.value = []
      for (let i = firstIndex; i < index; i++)
        activeIndexList.value.push(i)
    }
    else if (direction.value < 0 && index !== lastIndex - 1) {
      activeIndexList.value = []
      for (let i = firstIndex; i > index; i--)
        activeIndexList.value.push(i)
    }

    activeIndexList.value.push(index)
  }

  else {
    const i = activeIndexList.value.indexOf(index)
    activeIndexList.value.splice(i + 1)
  }
}

function clickOutsideHandler() {
  activeIndexList.value = []
  direction.value = 0
  min.value = 0
  max.value = 0
}

function mouseupEvent() {
  mouseup.value = true
  mousedown.value = false
}
function mousedownEvent() {
  mousedown.value = true
  mouseup.value = false
}
onMounted(() => {
  document.addEventListener('mouseup', mouseupEvent)
  document.addEventListener('mousedown', mousedownEvent)
})

onUnmounted(() => {
  document.removeEventListener('mouseup', mouseupEvent)
  document.removeEventListener('mousedown', mousedownEvent)
})
</script>

<template>
  <div>
    <div>
      <pre>
{{ `mousedown: ${mousedown}` }}
{{ `mouseup: ${mouseup}` }}
{{ `activeList: ${activeIndexList}` }}
{{ `direction: ${direction}` }}
{{ `min: ${min}` }}
{{ `max: ${max}` }}
      </pre>
    </div>
    <div v-click-outside="clickOutsideHandler" class="[&>div]:(h-8 px-2 border-(1 solid) select-none) flex">
      <div
        v-for="(value, index) in dateList" :key="index" :class="[
          disabledIndexList.includes(index) && 'bg-gray',
          activeIndexList.includes(index) && 'bg-red-500',
        ]"
        @mousedown="mousedownHandler(index)"
        @mouseup="mouseupHandler()"
        @mouseenter="mouseenterHandler(index)"
      >
        {{ value }}
      </div>
    </div>
  </div>
</template>

<style scoped>

</style>
