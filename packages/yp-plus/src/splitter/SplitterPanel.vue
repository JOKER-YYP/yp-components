<template>
  <slot />
</template>

<script setup lang="ts">
import type { SplitterSizeValue } from 'yp-shared'

defineOptions({ name: 'YpSplitterPanel' })

withDefaults(
  defineProps<{
    size?: SplitterSizeValue
    defaultSize?: SplitterSizeValue
    min?: SplitterSizeValue
    max?: SplitterSizeValue
    resizable?: boolean
    collapsible?: boolean | { start?: boolean; end?: boolean }
  }>(),
  {
    resizable: true,
    collapsible: false,
  },
)
</script>
