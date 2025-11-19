import '@unocss/reset/tailwind.css'
import 'virtual:uno.css'
import 'virtual:svg-icons-register'
import '~/styles/var.scss'
import '~/styles/index.css'
import '~/styles/element-plus.scss'

import { createApp } from 'vue'

import App from '~/App.vue'

import { setupRouter } from '~/router'
import '~/router/guard'

import { setupStore } from '~/store/pinia'

export const app = createApp(App)

setupRouter(app)

setupStore(app)

app.mount('#app')
