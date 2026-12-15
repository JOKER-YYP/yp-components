<script setup lang="ts">
import { computed, ref } from 'vue'
import type { ComponentSize } from 'yp-shared'

type FrameworkKey = 'vue3' | 'vue2' | 'react'
type ValueType = 'value' | 'object'

const borderless = ref(false)
const clearable = ref(false)
const disabled = ref(false)
const filterable = ref(false)
const loading = ref(false)
const multiple = ref(false)
const readonly = ref(false)
const size = ref<'small' | 'medium' | 'large'>('medium')
const valueType = ref<ValueType>('value')
const framework = ref<FrameworkKey>('vue3')
const copied = ref(false)
const value = ref<string | number | Array<string | number> | null>(null)

const options = [
  {
    value: 'rubber-soul',
    label: 'Rubber Soul',
    children: [
      { value: 'drive-my-car', label: 'Drive My Car' },
      { value: 'norwegian-wood', label: 'Norwegian Wood' },
      { value: 'you-wont-see-me', label: "You Won't See Me" },
    ],
  },
  {
    value: 'help',
    label: 'Help!',
    children: [
      { value: 'help-title', label: 'Help!' },
      { value: 'the-night-before', label: 'The Night Before' },
    ],
  },
]

const frameworkOptions: Array<{ key: FrameworkKey; label: string }> = [
  { key: 'vue3', label: 'Vue 3' },
  { key: 'vue2', label: 'Vue 2' },
  { key: 'react', label: 'React' },
]

const sizeMap: Record<'small' | 'medium' | 'large', ComponentSize> = {
  small: 'sm',
  medium: 'md',
  large: 'lg',
}

const resolvedSize = computed(() => sizeMap[size.value])

const codeMap = computed(() => {
  const attrs = [
    borderless.value ? 'borderless' : '',
    clearable.value ? 'clearable' : '',
    disabled.value ? 'disabled' : '',
    filterable.value ? 'filterable' : '',
    loading.value ? 'loading' : '',
    multiple.value ? 'multiple' : '',
    readonly.value ? 'readonly' : '',
    size.value !== 'medium' ? `size="${size.value}"` : '',
  ]
    .filter(Boolean)
    .join(' ')

  const vueAttrs = attrs ? ` ${attrs}` : ''
  const reactAttrs = [
    borderless.value ? 'borderless' : '',
    clearable.value ? 'clearable' : '',
    disabled.value ? 'disabled' : '',
    filterable.value ? 'filterable showSearch' : '',
    loading.value ? 'loading' : '',
    multiple.value ? 'multiple' : '',
    readonly.value ? 'readonly' : '',
    size.value !== 'medium' ? `size="${size.value}"` : '',
  ]
    .filter(Boolean)
    .join(' ')

  return {
    vue3: `<template>\n  <YpTreeSelect${vueAttrs} v-model="value" :options="options" />\n</template>`,
    vue2: `<template>\n  <yp-tree-select${vueAttrs} v-model="value" :options="options" />\n</template>`,
    react: `import { TreeSelect } from 'yp-react'\n\nexport function Demo() {\n  return <TreeSelect${reactAttrs ? ` ${reactAttrs}` : ''} options={options} />\n}`,
  }
})

const activeCode = computed(() => codeMap.value[framework.value])
const showCode = ref(false)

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
  <div class="playground">
    <div class="playground__preview">
      <span class="playground__tag">treeSelect</span>
      <div class="playground__stage">
        <YpTreeSelect
          v-model="value"
          :options="options"
          :borderless="borderless"
          :clearable="clearable"
          :disabled="disabled"
          :filterable="filterable"
          :loading="loading"
          :multiple="multiple"
          :readonly="readonly"
          :size="resolvedSize"
          default-expand-all
          placeholder="请选择"
          style="width: 280px; max-width: 100%"
        />
      </div>
      <div class="playground__codebar">
        <div class="playground__frameworks">
          <button
            v-for="item in frameworkOptions"
            :key="item.key"
            type="button"
            class="playground__fw"
            :class="{ 'is-active': framework === item.key }"
            @click="framework = item.key"
          >
            {{ item.label }}
          </button>
        </div>
        <div class="playground__actions">
          <button type="button" class="playground__copy" @click="copyCode">
            {{ copied ? '已复制' : '复制' }}
          </button>
          <button type="button" class="playground__copy" @click="showCode = !showCode">
            {{ showCode ? '隐藏代码' : '查看代码' }}
          </button>
        </div>
      </div>
      <pre v-if="showCode" class="playground__code"><code>{{ activeCode }}</code></pre>
    </div>

    <aside class="playground__config" aria-label="配置">
      <div class="playground__config-title">
        <span class="playground__bulb" aria-hidden="true">✦</span>
        配置
      </div>

      <label class="playground__switch"><span>borderless</span><input v-model="borderless" type="checkbox" /></label>
      <label class="playground__switch"><span>clearable</span><input v-model="clearable" type="checkbox" /></label>
      <label class="playground__switch"><span>disabled</span><input v-model="disabled" type="checkbox" /></label>
      <label class="playground__switch"><span>filterable</span><input v-model="filterable" type="checkbox" /></label>
      <label class="playground__switch"><span>loading</span><input v-model="loading" type="checkbox" /></label>
      <label class="playground__switch"><span>multiple</span><input v-model="multiple" type="checkbox" /></label>
      <label class="playground__switch"><span>readonly</span><input v-model="readonly" type="checkbox" /></label>

      <label class="playground__field">
        <span>size</span>
        <select v-model="size">
          <option value="small">small</option>
          <option value="medium">medium</option>
          <option value="large">large</option>
        </select>
      </label>
      <label class="playground__field">
        <span>valueType</span>
        <select v-model="valueType">
          <option value="value">value</option>
          <option value="object">object</option>
        </select>
      </label>
    </aside>
  </div>
</template>

<style scoped>
.playground__actions {
  display: inline-flex;
  gap: 4px;
}

.playground__tag {
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}
</style>
