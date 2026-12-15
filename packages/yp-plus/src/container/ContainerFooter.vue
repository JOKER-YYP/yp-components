<template>
  <component :is="tag" :class="classes" :style="inlineStyle">
    <slot />
  </component>
</template>

<script setup lang="ts">
import { computed, type CSSProperties } from 'vue'
import {
  containerFooterClassName,
  containerFooterInlineStyle,
  type ContainerPosition,
} from 'yp-shared'

defineOptions({ name: 'YpContainerFooter' })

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
    tag: 'footer',
  },
)

const classes = computed(() => containerFooterClassName(props))
const inlineStyle = computed(
  () => containerFooterInlineStyle(props) as CSSProperties,
)
</script>
