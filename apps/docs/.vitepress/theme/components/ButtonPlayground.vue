<script setup lang="ts">
import { computed, ref } from 'vue'
import type { ButtonShape, ButtonSize, ButtonTheme, ButtonVariant } from 'yp-shared'

type FrameworkKey = 'vue3' | 'vue2' | 'react'

const block = ref(false)
const disabled = ref(false)
const loading = ref(false)
const ghost = ref(false)
const plain = ref(false)
const text = ref(false)
const link = ref(false)
const dashed = ref(false)
const round = ref(false)
const circle = ref(false)
const danger = ref(false)
const bordered = ref(true)
const strong = ref(false)
const quaternary = ref(false)
const secondary = ref(false)
const shape = ref<ButtonShape>('rectangle')
const size = ref<ButtonSize>('md')
const theme = ref<ButtonTheme>('primary')
const variant = ref<ButtonVariant>('base')
const nativeType = ref<'button' | 'submit' | 'reset'>('button')
const framework = ref<FrameworkKey>('vue3')
const copied = ref(false)

const frameworkOptions: Array<{ key: FrameworkKey; label: string }> = [
  { key: 'vue3', label: 'Vue 3' },
  { key: 'vue2', label: 'Vue 2' },
  { key: 'react', label: 'React' },
]
const shapes: ButtonShape[] = ['rectangle', 'square', 'round', 'circle']
const sizes: ButtonSize[] = ['sm', 'md', 'lg']
const themes: ButtonTheme[] = ['default', 'primary', 'success', 'warning', 'danger', 'info']
const variants: ButtonVariant[] = [
  'base',
  'outline',
  'dashed',
  'text',
  'link',
  'plain',
  'filled',
  'quaternary',
]

function setFramework(key: FrameworkKey) {
  framework.value = key
}

const previewLabel = computed(() => {
  if (shape.value === 'square' || shape.value === 'circle' || circle.value) return ''
  return '确定'
})

const codeMap = computed(() => {
  const attrs = [
    theme.value !== 'default' ? `theme="${theme.value}"` : '',
    variant.value !== 'base' ? `variant="${variant.value}"` : '',
    shape.value !== 'rectangle' ? `shape="${shape.value}"` : '',
    size.value !== 'md' ? `size="${size.value}"` : '',
    block.value ? 'block' : '',
    disabled.value ? 'disabled' : '',
    loading.value ? 'loading' : '',
    ghost.value ? 'ghost' : '',
    plain.value ? 'plain' : '',
    text.value ? 'text' : '',
    link.value ? 'link' : '',
    dashed.value ? 'dashed' : '',
    round.value ? 'round' : '',
    circle.value ? 'circle' : '',
    danger.value ? 'danger' : '',
    !bordered.value ? ':bordered="false"' : '',
    strong.value ? 'strong' : '',
    quaternary.value ? 'quaternary' : '',
    secondary.value ? 'secondary' : '',
    nativeType.value !== 'button' ? `native-type="${nativeType.value}"` : '',
  ]
    .filter(Boolean)
    .join(' ')

  const vueAttrs = attrs ? ` ${attrs}` : ''
  const isIconOnly = shape.value === 'square' || shape.value === 'circle' || circle.value
  const content = isIconOnly ? '\n    <template #icon>+</template>\n  ' : '确定'
  const reactAttrs = vueAttrs.replace(/native-type=/g, 'htmlType=')

  return {
    vue3: `<template>\n  <YpButton${vueAttrs}>${content}</YpButton>\n</template>`,
    vue2: `<template>\n  <yp-button${vueAttrs}>${content}</yp-button>\n</template>`,
    react: `import { Button } from 'yp-react'\n\nexport function Demo() {\n  return <Button${reactAttrs}${
      isIconOnly ? ' icon={<span>+</span>}' : ''
    }>${isIconOnly ? '' : '确定'}</Button>\n}`,
  }
})

const activeCode = computed(() => codeMap.value[framework.value])

async function copyCode() {
  try {
    await navigator.clipboard.writeText(activeCode.value)
    copied.value = true
    window.setTimeout(() => {
      copied.value = false
    }, 1500)
  } catch {
    copied.value = false
  }
}
</script>

<template>
  <div class="playground" :class="{ 'is-ghost-scene': ghost }">
    <div class="playground__preview">
      <span class="playground__tag">button</span>
      <div class="playground__stage">
        <YpButton
          :theme="theme"
          :variant="variant"
          :shape="shape"
          :size="size"
          :block="block"
          :disabled="disabled"
          :loading="loading"
          :ghost="ghost"
          :plain="plain"
          :text="text"
          :link="link"
          :dashed="dashed"
          :round="round"
          :circle="circle"
          :danger="danger"
          :bordered="bordered"
          :strong="strong"
          :quaternary="quaternary"
          :secondary="secondary"
          :native-type="nativeType"
        >
          <template v-if="shape === 'square' || shape === 'circle' || circle" #icon>
            <span aria-hidden="true">+</span>
          </template>
          {{ previewLabel }}
        </YpButton>
      </div>
      <div class="playground__codebar">
        <div class="playground__frameworks">
          <button
            v-for="item in frameworkOptions"
            :key="item.key"
            type="button"
            class="playground__fw"
            :class="{ 'is-active': framework === item.key }"
            @click="setFramework(item.key)"
          >
            {{ item.label }}
          </button>
        </div>
        <button type="button" class="playground__copy" @click="copyCode">
          {{ copied ? '已复制' : '复制代码' }}
        </button>
      </div>
      <pre class="playground__code"><code>{{ activeCode }}</code></pre>
    </div>

    <aside class="playground__config" aria-label="配置">
      <div class="playground__config-title">
        <span class="playground__bulb" aria-hidden="true">✦</span>
        配置
      </div>

      <label class="playground__switch"><span>block</span><input v-model="block" type="checkbox" /></label>
      <label class="playground__switch"><span>disabled</span><input v-model="disabled" type="checkbox" /></label>
      <label class="playground__switch"><span>loading</span><input v-model="loading" type="checkbox" /></label>
      <label class="playground__switch"><span>ghost</span><input v-model="ghost" type="checkbox" /></label>
      <label class="playground__switch"><span>plain</span><input v-model="plain" type="checkbox" /></label>
      <label class="playground__switch"><span>text</span><input v-model="text" type="checkbox" /></label>
      <label class="playground__switch"><span>link</span><input v-model="link" type="checkbox" /></label>
      <label class="playground__switch"><span>dashed</span><input v-model="dashed" type="checkbox" /></label>
      <label class="playground__switch"><span>round</span><input v-model="round" type="checkbox" /></label>
      <label class="playground__switch"><span>circle</span><input v-model="circle" type="checkbox" /></label>
      <label class="playground__switch"><span>danger</span><input v-model="danger" type="checkbox" /></label>
      <label class="playground__switch"><span>bordered</span><input v-model="bordered" type="checkbox" /></label>
      <label class="playground__switch"><span>strong</span><input v-model="strong" type="checkbox" /></label>
      <label class="playground__switch"><span>quaternary</span><input v-model="quaternary" type="checkbox" /></label>
      <label class="playground__switch"><span>secondary</span><input v-model="secondary" type="checkbox" /></label>

      <label class="playground__field">
        <span>theme</span>
        <select v-model="theme">
          <option v-for="item in themes" :key="item" :value="item">{{ item }}</option>
        </select>
      </label>
      <label class="playground__field">
        <span>variant</span>
        <select v-model="variant">
          <option v-for="item in variants" :key="item" :value="item">{{ item }}</option>
        </select>
      </label>
      <label class="playground__field">
        <span>shape</span>
        <select v-model="shape">
          <option v-for="item in shapes" :key="item" :value="item">{{ item }}</option>
        </select>
      </label>
      <label class="playground__field">
        <span>size</span>
        <select v-model="size">
          <option v-for="item in sizes" :key="item" :value="item">{{ item }}</option>
        </select>
      </label>
      <label class="playground__field">
        <span>nativeType</span>
        <select v-model="nativeType">
          <option value="button">button</option>
          <option value="submit">submit</option>
          <option value="reset">reset</option>
        </select>
      </label>
    </aside>
  </div>
</template>
