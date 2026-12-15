<template>
  <section :class="classes">
    <slot />
  </section>
</template>

<script setup lang="ts">
import { computed, useSlots } from 'vue'
import {
  layoutClassName,
  resolveLayoutHasSider,
  type LayoutBaseProps,
  type LayoutDirection,
  type LayoutPosition,
  type LayoutSiderPlacement,
} from 'yp-shared'
import { flattenVNodes, vnodeComponentName } from '../utils/slots'

defineOptions({ name: 'YpLayout' })

const props = withDefaults(
  defineProps<{
    direction?: LayoutDirection
    hasSider?: boolean
    position?: LayoutPosition
    siderPlacement?: LayoutSiderPlacement
    embedded?: boolean
  }>(),
  {
    position: 'static',
    siderPlacement: 'left',
    embedded: false,
  },
)

const slots = useSlots()

const detectedSider = computed(() =>
  flattenVNodes(slots.default?.()).some((v) => {
    const name = vnodeComponentName(v)
    return name === 'YpLayoutSider' || name === 'YpLayoutAside'
  }),
)

const hasSider = computed(() => resolveLayoutHasSider(props as LayoutBaseProps, detectedSider.value))

const classes = computed(() =>
  layoutClassName({
    ...(props as LayoutBaseProps),
    hasSider: hasSider.value,
  }),
)
</script>
