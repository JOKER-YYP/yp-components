<template>
  <div :class="classes">
    <div v-for="(vnode, index) in children" :key="index" class="yp-space-compact__item">
      <component :is="vnode" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, useSlots } from 'vue'
import {
  spaceCompactClassName,
  type ComponentSize,
  type SpaceCompactBaseProps,
  type SpaceDirection,
} from 'yp-shared'
import { flattenVNodes } from '../utils/slots'

defineOptions({ name: 'YpSpaceCompact' })

const props = withDefaults(
  defineProps<{
    direction?: SpaceDirection
    orientation?: SpaceDirection
    vertical?: boolean
    block?: boolean
    size?: ComponentSize | 'small' | 'medium' | 'large'
  }>(),
  {
    block: false,
  },
)

const slots = useSlots()
const children = computed(() => flattenVNodes(slots.default?.()))
const classes = computed(() => spaceCompactClassName(props as SpaceCompactBaseProps))
</script>
