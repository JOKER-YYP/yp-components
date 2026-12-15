<template>
  <div :class="rootClass" :style="rootStyle">
    <svg
      v-if="variant === 'image'"
      viewBox="0 0 24 24"
      class="yp-skeleton-item__image-icon"
      aria-hidden="true"
    >
      <path
        d="M19 5v14H5V5h14zm0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-4.86 8.86l-3 3.87L9 13.14 6 17h12l-3.86-5.14z"
        fill="currentColor"
      />
    </svg>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import {
  resolveSkeletonItemVariant,
  skeletonItemClassName,
  skeletonItemStyle,
  type SkeletonAnimation,
  type SkeletonItemBaseProps,
  type SkeletonItemVariant,
  type SkeletonSizeInput,
} from 'yp-shared'

defineOptions({ name: 'YpSkeletonItem' })

const props = withDefaults(
  defineProps<
    SkeletonItemBaseProps & {
      variant?: SkeletonItemVariant
      size?: SkeletonSizeInput
      animation?: SkeletonAnimation
    }
  >(),
  {
    variant: 'text',
    active: undefined,
    animated: undefined,
    animation: undefined,
    round: false,
    circle: false,
    block: false,
    width: undefined,
    height: undefined,
    size: undefined,
    shape: undefined,
    className: undefined,
    customClass: undefined,
  },
)

const variant = computed(() => resolveSkeletonItemVariant(props))
const rootClass = computed(() => skeletonItemClassName(props))
const rootStyle = computed(() => skeletonItemStyle(props))
</script>
