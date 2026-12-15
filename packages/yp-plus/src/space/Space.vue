<template>
  <div :class="classes" :style="mergedStyle">
    <template v-for="(vnode, index) in children" :key="index">
      <div v-if="resolved.wrapItem" class="yp-space__item">
        <component :is="vnode" />
      </div>
      <component :is="vnode" v-else />
      <div
        v-if="showSeparator(index)"
        class="yp-space__separator"
        aria-hidden="true"
      >
        <slot name="separator">{{ resolved.separator }}</slot>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, useSlots, type CSSProperties } from 'vue'
import {
  resolveSpaceProps,
  spaceClassName,
  spaceInlineStyle,
  type SpaceAlign,
  type SpaceBaseProps,
  type SpaceDirection,
  type SpaceJustify,
  type SpaceSizeValue,
} from 'yp-shared'
import { flattenVNodes } from '../utils/slots'

defineOptions({ name: 'YpSpace' })

const props = withDefaults(
  defineProps<{
    direction?: SpaceDirection
    orientation?: SpaceDirection
    vertical?: boolean
    size?: SpaceSizeValue
    align?: SpaceAlign
    alignment?: SpaceAlign
    justify?: SpaceJustify
    wrap?: boolean
    breakLine?: boolean
    fill?: boolean
    fillRatio?: number
    inline?: boolean
    reverse?: boolean
    wrapItem?: boolean
    separator?: string
    spacer?: string
    split?: string
  }>(),
  {
    inline: true,
    wrapItem: true,
    fillRatio: 100,
  },
)

const slots = useSlots()
const children = computed(() => flattenVNodes(slots.default?.()))
const resolved = computed(() => resolveSpaceProps(props as SpaceBaseProps))
const classes = computed(() => spaceClassName(props as SpaceBaseProps))
const mergedStyle = computed(() => spaceInlineStyle(props as SpaceBaseProps) as CSSProperties)

function showSeparator(index: number) {
  if (index >= children.value.length - 1) return false
  return Boolean(resolved.value.separator || slots.separator)
}
</script>
