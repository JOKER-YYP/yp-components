<template>
  <footer :class="classes" :style="inlineStyle">
    <slot />
  </footer>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import {
  layoutFooterClassName,
  layoutFooterInlineStyle,
  type LayoutFooterBaseProps,
  type LayoutPosition,
} from 'yp-shared'

defineOptions({ name: 'YpLayoutFooter' })

const props = withDefaults(
  defineProps<{
    height?: number | string
    bordered?: boolean
    inverted?: boolean
    position?: LayoutPosition
  }>(),
  {
    bordered: false,
    inverted: false,
    position: 'static',
  },
)

const classes = computed(() => layoutFooterClassName(props as LayoutFooterBaseProps))
const inlineStyle = computed(() => layoutFooterInlineStyle(props as LayoutFooterBaseProps))
</script>
