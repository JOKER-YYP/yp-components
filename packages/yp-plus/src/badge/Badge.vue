<template>
  <span v-if="status" :class="classes">
    <span class="yp-badge__status-dot" :style="statusDotStyle" />
    <span v-if="text || $slots.default" class="yp-badge__status-text">
      <slot>{{ text }}</slot>
    </span>
  </span>
  <span v-else :class="classes">
    <slot>{{ content }}</slot>
    <span
      v-if="showIndicator"
      class="yp-badge__content"
      :style="contentStyle"
      :title="nativeTitle"
    >
      <slot name="count">{{ displayCount }}</slot>
    </span>
  </span>
</template>

<script setup lang="ts">
import { computed, type CSSProperties } from 'vue'
import {
  badgeClassName,
  badgeContentStyle,
  formatBadgeCount,
  resolveBadgeDot,
  shouldShowBadgeIndicator,
  type BadgeBaseProps,
} from 'yp-shared'

defineOptions({ name: 'YpBadge' })

const props = withDefaults(defineProps<BadgeBaseProps>(), {
  show: true,
  showZero: false,
  hidden: false,
  processing: false,
  shape: 'circle',
})

const classes = computed(() => badgeClassName(props))
const displayCount = computed(() => formatBadgeCount(props))
const showIndicator = computed(() => shouldShowBadgeIndicator(props))
const contentStyle = computed(() => badgeContentStyle(props) as CSSProperties | undefined)
const statusDotStyle = computed(() => (props.color ? { background: props.color } : undefined))
const nativeTitle = computed(() => {
  if (props.title === false || props.title === null) return undefined
  if (typeof props.title === 'string') return props.title
  if (resolveBadgeDot(props)) return undefined
  return displayCount.value ?? undefined
})
</script>
