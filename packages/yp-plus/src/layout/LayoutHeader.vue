<template>
  <header :class="classes" :style="inlineStyle">
    <slot />
  </header>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import {
  layoutHeaderClassName,
  layoutHeaderInlineStyle,
  type LayoutHeaderBaseProps,
  type LayoutPosition,
} from 'yp-shared'

defineOptions({ name: 'YpLayoutHeader' })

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

const classes = computed(() => layoutHeaderClassName(props as LayoutHeaderBaseProps))
const inlineStyle = computed(() => layoutHeaderInlineStyle(props as LayoutHeaderBaseProps))
</script>
