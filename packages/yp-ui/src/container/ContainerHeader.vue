<template>
  <component :is="tag" :class="classes" :style="inlineStyle">
    <slot />
  </component>
</template>

<script setup lang="ts">
import { computed, type CSSProperties } from 'vue'
import {
  containerHeaderClassName,
  containerHeaderInlineStyle,
  type ContainerPosition,
} from 'yp-shared'

defineOptions({ name: 'YpContainerHeader' })

const props = withDefaults(
  defineProps<{
    height?: number | string
    bordered?: boolean
    inverted?: boolean
    position?: ContainerPosition
    tag?: string
  }>(),
  {
    height: '60px',
    bordered: false,
    inverted: false,
    position: 'static',
    tag: 'header',
  },
)

const classes = computed(() => containerHeaderClassName(props))
const inlineStyle = computed(
  () => containerHeaderInlineStyle(props) as CSSProperties,
)
</script>
