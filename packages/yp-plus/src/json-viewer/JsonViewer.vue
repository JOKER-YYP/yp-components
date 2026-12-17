<template>
  <div :class="rootClass">
    <JsonNode
      :value="parsed"
      path="$"
      :depth="0"
      :expand-depth="expandDepth"
      label="root"
      :is-root="true"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import {
  jsonViewerClassName,
  parseJsonViewerValue,
  resolveJsonViewerExpandDepth,
  resolveJsonViewerSource,
} from 'yp-shared'
import { JsonNode } from './JsonNode'

defineOptions({ name: 'YpJsonViewer' })

const props = withDefaults(
  defineProps<{
    value?: unknown
    data?: unknown
    source?: unknown
    defaultExpandDepth?: number
    defaultExpandAll?: boolean
  }>(),
  {
    value: undefined,
    data: undefined,
    source: undefined,
    defaultExpandDepth: 2,
    defaultExpandAll: false,
  },
)

const parsed = computed(() =>
  parseJsonViewerValue(resolveJsonViewerSource(props)),
)
const expandDepth = computed(() => resolveJsonViewerExpandDepth(props))
const rootClass = computed(() => jsonViewerClassName())
</script>
