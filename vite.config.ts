import { resolve } from 'node:path'
import { cwd } from 'node:process'
import { defineConfig, loadEnv } from 'vite'
import Vue from '@vitejs/plugin-vue'
import VueJsx from '@vitejs/plugin-vue-jsx'
import Components from 'unplugin-vue-components/vite'
import AutoImport from 'unplugin-auto-import/vite'
import UnoCss from 'unocss/vite'
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
import ElementPlus from 'unplugin-element-plus/vite'

const root = cwd()

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, root)

  return {
    base: env.VITE_PUBLIC_PATH,

    resolve: {
      alias: {
        '~/': `${resolve(root, '.', 'src')}/`,
      },
    },

    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `@use "~/styles/element-plus.var.scss" as *;`,
        },
      },
    },

    plugins: [
      Vue(),

      VueJsx(),

      AutoImport({
        imports: ['vue', 'vue-router', 'pinia'],
        dts: 'src/types/auto-imports.d.ts',
        resolvers: [
          ElementPlusResolver({
            importStyle: 'sass',
          }),
        ],
      }),

      Components({
        dts: 'src/types/components.d.ts',
        resolvers: [
          ElementPlusResolver({
            importStyle: 'sass',
          }),
        ],
      }),

      UnoCss(),

      createSvgIconsPlugin({
        iconDirs: [resolve(root, 'src/assets/svg')],
      }),

      // 使用 tsx 无法自动引入样式 所以安装插件
      ElementPlus({
        useSource: true,
      }),
    ],

    server: {
      host: '0.0.0.0',
      port: 8800,
      proxy: {
        '/api': env.VITE_BASE_URL,
      },
    },
  }
})
