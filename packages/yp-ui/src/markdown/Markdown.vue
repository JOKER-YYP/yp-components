<template>
  <div :class="rootClass" v-html="html" />
</template>

<script setup lang="ts">
import { computed, useSlots } from 'vue'
import {
  markdownClassName,
  markdownToHtml,
  resolveMarkdownContent,
} from 'yp-shared'

defineOptions({ name: 'YpMarkdown' })

const props = withDefaults(
  defineProps<{
    content?: string
    source?: string
  }>(),
  {
    content: undefined,
    source: undefined,
  },
)

const slots = useSlots()

function slotText(): string {
  const nodes = slots.default?.({})
  if (!nodes?.length) return ''
  return nodes
    .map((n) => (typeof n.children === 'string' ? n.children : ''))
    .join('')
}

const raw = computed(() => resolveMarkdownContent(props, slotText()))
const html = computed(() => markdownToHtml(raw.value))
const rootClass = computed(() => markdownClassName())
</script>
