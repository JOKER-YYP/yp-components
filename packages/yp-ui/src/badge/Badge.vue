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
<script lang="ts">
import Vue from 'vue'
import {
  badgeClassName,
  badgeContentStyle,
  formatBadgeCount,
  resolveBadgeDot,
  shouldShowBadgeIndicator,
} from 'yp-shared'

export default Vue.extend({
  name: 'YpBadge',
  props: {
    count: [Number, String],
    value: [Number, String],
    max: Number,
    overflowCount: Number,
    maxCount: Number,
    dot: Boolean,
    isDot: Boolean,
    showZero: Boolean,
    show: { type: Boolean, default: true },
    hidden: Boolean,
    offset: Array,
    color: String,
    status: String,
    text: String,
    type: String,
    processing: Boolean,
    size: String,
    shape: { type: String, default: 'circle' },
    content: String,
    title: [String, Boolean],
  },
  computed: {
    classes(): string {
      return badgeClassName(this.$props as never)
    },
    displayCount(): string | null {
      return formatBadgeCount(this.$props as never)
    },
    showIndicator(): boolean {
      return shouldShowBadgeIndicator(this.$props as never)
    },
    contentStyle(): Record<string, string> | undefined {
      return badgeContentStyle(this.$props as never)
    },
    statusDotStyle(): Record<string, string> | undefined {
      return this.color ? { background: this.color } : undefined
    },
    nativeTitle(): string | undefined {
      if (this.title === false || this.title === null) return undefined
      if (typeof this.title === 'string') return this.title
      if (resolveBadgeDot(this.$props as never)) return undefined
      return this.displayCount ?? undefined
    },
  },
})
</script>
