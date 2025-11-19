<script setup>
import { onMounted, onUnmounted } from 'vue'
import { ElInput } from 'element-plus'
import AMapLoader from '@amap/amap-jsapi-loader'
import Axios from 'axios'
import { MAP_SDK_KEY, MAP_WEB_KEY } from '~/constant/config'

const props = defineProps({
  width: {
    type: String,
    default: '100%',
  },
  height: {
    type: String,
    default: '300px',
  },
  position: {
    type: [Array, String],
  },
  title: {
    type: String,
    default: '',
  },
  city: {
    type: String,
    default: '',
  },
})

const container = ref()

let map = null
let marker = null

function initMap() {
  AMapLoader.load({
    key: MAP_SDK_KEY,
    version: '2.0',
    plugins: ['AMap.Marker'],
  })
    .then((AMap) => {
      map = new AMap.Map(container.value, {
        // viewMode: '3D',
        // center: location,
        zoom: 11,
      })
      updateMarker(props.position)
      // 首次中心点
      if (!props.position)
        setCenter(props.city)
    })
    .catch(() => {
    })
}

watch(
  () => props.position,
  (val) => {
    updateMarker(val)
  },
)

async function setCenter(keywords) {
  const res = await Axios.get('https://restapi.amap.com/v3/place/text', {
    params: {
      key: MAP_WEB_KEY,
      keywords,
    },
  })
  const location = res.data?.pois[0]?.location.split(',') || []
  map?.setCenter(location)
}

function updateMarker(position) {
  position = typeof position === 'string' ? position.split(',').map(Number) : position.map(Number)
  map.clearMap()
  if (!position || position.length !== 2)
    return

  marker = new AMap.Marker({
    // icon: '//a.amap.com/jsapi_demos/static/demo-center/icons/poi-marker-default.png',
    position,
    offset: new AMap.Pixel(0, 0),
  })
  marker.setMap(map)
  marker.setLabel({
    direction: 'top',
    offset: new AMap.Pixel(0, -10), // 设置文本标注偏移量
    content: props.title, // 设置文本标注内容
  })

  // 缩放地图到合适的视野级别
  map.setFitView([marker])
}

onMounted(() => {
  initMap()
})

onUnmounted(() => {
  map?.destroy()
})

defineExpose({
  setCenter,
  updateMarker,
})
</script>

<template>
  <div>
    <div ref="container" :style="{ width, height }" />
  </div>
</template>

<style scoped>
:deep(.amap-marker-label) {
    border: none;
    padding: 6px;
    border-radius: 4px;
}
</style>
