<template>
  <component :is="tag" :class="classes">
    <slot />
  </component>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import {
  containerMainClassName,
  type ContainerPosition,
} from 'yp-shared'

defineOptions({ name: 'YpContainerMain' })

const props = withDefaults(
  defineProps<{
    position?: ContainerPosition
    embedded?: boolean
    tag?: string
  }>(),
  {
    position: 'static',
    embedded: false,
    tag: 'main',
  },
)

const classes = computed(() => containerMainClassName(props))
</script>
