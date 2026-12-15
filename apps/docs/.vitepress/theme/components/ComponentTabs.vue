<script setup lang="ts">
export type DocTab = 'demo' | 'api' | 'guide'

defineProps<{
  modelValue: DocTab
}>()

const emit = defineEmits<{
  'update:modelValue': [value: DocTab]
}>()

const tabs: Array<{ key: DocTab; label: string }> = [
  { key: 'demo', label: '示例' },
  { key: 'api', label: 'API' },
  { key: 'guide', label: '指南' },
]
</script>

<template>
  <div class="doc-tabs" role="tablist" aria-label="文档分区">
    <button
      v-for="tab in tabs"
      :key="tab.key"
      type="button"
      class="doc-tabs__item"
      :class="{ 'is-active': modelValue === tab.key }"
      role="tab"
      :aria-selected="modelValue === tab.key"
      @click="emit('update:modelValue', tab.key)"
    >
      {{ tab.label }}
    </button>
  </div>
</template>
