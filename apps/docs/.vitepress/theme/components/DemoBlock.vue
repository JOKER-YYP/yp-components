<script setup lang="ts">
import { computed, ref } from 'vue'

export type FrameworkKey = 'vue3' | 'vue2' | 'react'

const props = withDefaults(
  defineProps<{
    title?: string
    description?: string
    codes: Partial<Record<FrameworkKey, string>>
    defaultFramework?: FrameworkKey
  }>(),
  {
    title: '',
    description: '',
    defaultFramework: 'vue3',
  },
)

const expanded = ref(false)
const copied = ref(false)
const framework = ref<FrameworkKey>(props.defaultFramework)

const frameworks = computed(() => {
  const order: FrameworkKey[] = ['vue3', 'vue2', 'react']
  const labels: Record<FrameworkKey, string> = {
    vue3: 'Vue 3',
    vue2: 'Vue 2',
    react: 'React',
  }
  return order
    .filter((key) => Boolean(props.codes[key]))
    .map((key) => ({ key, label: labels[key] }))
})

const activeCode = computed(() => props.codes[framework.value] ?? '')

async function copyCode() {
  if (!activeCode.value) return
  try {
    await navigator.clipboard.writeText(activeCode.value)
    copied.value = true
    window.setTimeout(() => {
      copied.value = false
    }, 1600)
  } catch {
    copied.value = false
  }
}

function toggle() {
  expanded.value = !expanded.value
}
</script>

<template>
  <div class="demo-block">
    <div v-if="title || description" class="demo-block__meta">
      <h3 v-if="title" class="demo-block__title">{{ title }}</h3>
      <p v-if="description" class="demo-block__desc">{{ description }}</p>
    </div>

    <div class="demo-block__source">
      <div class="demo-block__example">
        <slot />
      </div>

      <div class="demo-block__control">
        <div class="demo-block__tabs" role="tablist" aria-label="框架源码">
          <button
            v-for="item in frameworks"
            :key="item.key"
            type="button"
            class="demo-block__tab"
            :class="{ 'is-active': framework === item.key }"
            role="tab"
            :aria-selected="framework === item.key"
            @click="framework = item.key"
          >
            {{ item.label }}
          </button>
        </div>

        <div class="demo-block__actions">
          <button type="button" class="demo-block__action" @click="copyCode">
            {{ copied ? '已复制' : '复制代码' }}
          </button>
          <button type="button" class="demo-block__action demo-block__action--primary" @click="toggle">
            {{ expanded ? '隐藏代码' : '显示代码' }}
            <span class="demo-block__chevron" :class="{ 'is-open': expanded }" aria-hidden="true">▾</span>
          </button>
        </div>
      </div>

      <div v-show="expanded" class="demo-block__code">
        <pre><code>{{ activeCode }}</code></pre>
      </div>
    </div>
  </div>
</template>
