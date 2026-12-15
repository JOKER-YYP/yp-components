<template>
  <div :class="rootClass" :style="rootStyle">
    <svg
      v-if="resolvedVariant === 'image'"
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

<script>
import {
  resolveSkeletonItemVariant,
  skeletonItemClassName,
  skeletonItemStyle,
} from 'yp-shared'

export default {
  name: 'YpSkeletonItem',
  props: {
    variant: { type: String, default: 'text' },
    active: { type: Boolean, default: undefined },
    animated: { type: Boolean, default: undefined },
    animation: { type: String, default: undefined },
    round: Boolean,
    circle: Boolean,
    block: Boolean,
    width: [Number, String],
    height: [Number, String],
    size: [Number, String],
    shape: String,
    className: String,
    customClass: String,
  },
  computed: {
    resolvedVariant() {
      return resolveSkeletonItemVariant(this.$props)
    },
    rootClass() {
      return skeletonItemClassName(this.$props)
    },
    rootStyle() {
      return skeletonItemStyle(this.$props)
    },
  },
}
</script>
