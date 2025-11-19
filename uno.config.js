import { defineConfig, presetIcons, presetUno, transformerDirectives, transformerVariantGroup } from 'unocss'

// 生成颜色变量 c-primary-light-3: var(--color-primary-light-3)
function getVarColors(type) {
  const obj = {}
  obj[type] = `var(--color-${type})`

  const lightLevel = [3, 5, 7, 8, 9]
  const darkLevel = [2]

  lightLevel.forEach((i) => {
    obj[`${type}-light-${i}`] = `var(--color-${type}-light-${i})`
  })

  darkLevel.forEach((i) => {
    obj[`${type}-dark-${i}`] = `var(--color-${type}-dark-${i})`
  })

  return obj
}

const types = ['primary', 'success', 'warning', 'danger', 'error', 'info']

const colorsMap = types.reduce(
  (color, type) => {
    return {
      ...color,
      ...getVarColors(type),
    }
  },
  {},
)

const colors = {
  ...colorsMap,
  'text-primary': 'var(--color-text-primary)',
  'text-regular': 'var(--color-text-regular)',
  'text-secondary': 'var(--color-text-secondary)',
  'text-placeholder': 'var(--color-text-placeholder)',
  'text-disabled': 'var(--color-text-disabled)',
}

export default defineConfig({
  presets: [
    presetUno(),
    presetIcons({
      extraProperties: {
        display: 'inline-block',
      },
    }),
  ],

  transformers: [
    transformerDirectives(),
    transformerVariantGroup(),
  ],

  shortcuts: [
    ['flex-center', 'flex justify-center items-center'],
    ['link', 'c-primary hover:c-primary-light-3 cursor-pointer'],
  ],

  theme: {
    colors,
  },

  safelist: [],
})
