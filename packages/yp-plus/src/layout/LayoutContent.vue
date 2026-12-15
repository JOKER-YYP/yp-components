<template>
  <main :class="classes">
    <slot />
  </main>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import {
  layoutContentClassName,
  type LayoutContentBaseProps,
  type LayoutPosition,
} from 'yp-shared'

defineOptions({ name: 'YpLayoutContent' })

const props = withDefaults(
  defineProps<{
    position?: LayoutPosition
    embedded?: boolean
  }>(),
  {
    position: 'static',
    embedded: false,
  },
)

const classes = computed(() => layoutContentClassName(props as LayoutContentBaseProps))
</script>
