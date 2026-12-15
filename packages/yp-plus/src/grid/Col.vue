<template>
  <component :is="tag || 'div'" :class="classes" :style="inlineStyle">
    <slot />
  </component>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import {
  colClassName,
  colInlineStyle,
  type ColBaseProps,
  type ColSize,
} from 'yp-shared'
import { useRowGutter } from './context'

defineOptions({ name: 'YpCol' })

const props = defineProps<{
  span?: number
  offset?: number
  push?: number
  pull?: number
  order?: number
  flex?: string | number
  xs?: ColSize
  sm?: ColSize
  md?: ColSize
  lg?: ColSize
  xl?: ColSize
  xxl?: ColSize
  tag?: string
}>()

const row = useRowGutter()
const gutterX = computed(() => row?.gutterX.value ?? 0)
const classes = computed(() => colClassName(props as ColBaseProps))
const inlineStyle = computed(() => colInlineStyle(props as ColBaseProps, gutterX.value))
</script>
