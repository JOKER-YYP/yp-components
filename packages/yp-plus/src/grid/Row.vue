<template>
  <component :is="tag || 'div'" :class="classes" :style="inlineStyle">
    <slot />
  </component>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import {
  createDefaultGridScreens,
  resolveGutterPair,
  rowClassName,
  rowInlineStyle,
  subscribeGridScreens,
  type GridScreens,
  type RowAlign,
  type RowBaseProps,
  type RowGutter,
  type RowJustify,
} from 'yp-shared'
import { provideRowGutter } from './context'

defineOptions({ name: 'YpRow' })

const props = withDefaults(
  defineProps<{
    gutter?: RowGutter
    justify?: RowJustify
    align?: RowAlign
    wrap?: boolean
    tag?: string
  }>(),
  {
    wrap: true,
  },
)

const screens = ref<GridScreens>(createDefaultGridScreens())
let stop: (() => void) | undefined

onMounted(() => {
  stop = subscribeGridScreens((next) => {
    screens.value = next
  })
})

onUnmounted(() => {
  stop?.()
})

const classes = computed(() => rowClassName(props as RowBaseProps))
const inlineStyle = computed(() => rowInlineStyle(props as RowBaseProps, screens.value))
const gutterX = computed(() => resolveGutterPair(props.gutter, screens.value)[0])

provideRowGutter({ gutterX })
</script>
