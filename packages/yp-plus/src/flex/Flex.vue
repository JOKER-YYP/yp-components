<template>
  <component :is="resolved.tag" :class="classes" :style="inlineStyle">
    <slot />
  </component>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import {
  flexClassName,
  flexInlineStyle,
  resolveFlexProps,
  type FlexAlign,
  type FlexBaseProps,
  type FlexGapValue,
  type FlexJustify,
  type FlexOrientation,
  type FlexWrap,
} from 'yp-shared'

defineOptions({ name: 'YpFlex' })

const props = withDefaults(
  defineProps<{
    vertical?: boolean
    orientation?: FlexOrientation
    wrap?: FlexWrap
    justify?: FlexJustify
    align?: FlexAlign
    gap?: FlexGapValue
    size?: FlexGapValue
    inline?: boolean
    reverse?: boolean
    flex?: string | number
    component?: string
    tag?: string
  }>(),
  {
    vertical: false,
    inline: false,
    reverse: false,
  },
)

const resolved = computed(() => resolveFlexProps(props as FlexBaseProps))
const classes = computed(() => flexClassName(props as FlexBaseProps))
const inlineStyle = computed(() => flexInlineStyle(props as FlexBaseProps))
</script>
