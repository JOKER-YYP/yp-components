<template>
  <li :class="itemClass">
    <div class="yp-timeline__tail" aria-hidden="true" />
    <div class="yp-timeline__node">
      <slot name="dot">
        <slot name="icon">
          <span
            v-if="loading"
            class="yp-timeline__dot yp-timeline__dot--loading"
            :style="dotStyle"
          />
          <span
            v-else-if="iconText != null"
            class="yp-timeline__dot yp-timeline__dot--custom"
            :style="dotStyle"
            >{{ iconText }}</span
          >
          <span v-else class="yp-timeline__dot" :style="dotStyle" />
        </slot>
      </slot>
    </div>

    <div class="yp-timeline__wrapper">
      <div
        v-if="labelText != null || $slots.label || $slots.timestamp || $slots.time || $slots.header || $slots.title"
        class="yp-timeline__label"
      >
        <slot name="label">
          <slot name="timestamp">
            <slot name="time">
              <slot name="title">
                <slot name="header">{{ labelText }}</slot>
              </slot>
            </slot>
          </slot>
        </slot>
      </div>
      <div class="yp-timeline__content">
        <slot>{{ contentText }}</slot>
      </div>
      <div v-if="$slots.footer" class="yp-timeline__footer">
        <slot name="footer" />
      </div>
    </div>
  </li>
</template>

<script>
import {
  resolveTimelineItemColor,
  resolveTimelineItemContent,
  resolveTimelineItemLabel,
  resolveTimelineItemSide,
  timelineItemClassName,
} from 'yp-shared'

export default {
  name: 'YpTimelineItem',
  inject: {
    ypTimelineCtx: {
      from: 'yp-timeline-ctx',
      default: null,
    },
  },
  props: {
    content: String,
    children: String,
    label: String,
    title: String,
    time: String,
    timestamp: String,
    color: String,
    dotColor: String,
    type: String,
    icon: String,
    dot: String,
    loading: Boolean,
    lineType: String,
    hollow: Boolean,
    hideTimestamp: Boolean,
    center: Boolean,
    size: String,
    labelAlign: String,
    placement: String,
    position: String,
    index: {
      type: Number,
      default: 0,
    },
    pending: Boolean,
  },
  computed: {
    contentText() {
      return resolveTimelineItemContent(this)
    },
    labelText() {
      return resolveTimelineItemLabel(this)
    },
    iconText() {
      return this.icon != null ? this.icon : this.dot
    },
    colorResolved() {
      return resolveTimelineItemColor(this)
    },
    side() {
      const ctx = this.ypTimelineCtx
      const mode = ctx && ctx.mode ? ctx.mode.value || ctx.mode : 'left'
      const alt =
        ctx && ctx.alternateReverse
          ? ctx.alternateReverse.value || ctx.alternateReverse
          : false
      return resolveTimelineItemSide(this.index, mode, Boolean(alt), this)
    },
    itemClass() {
      return timelineItemClassName({
        side: this.side,
        loading: this.loading,
        pending: this.pending,
        hollow: this.hollow,
        center: this.center,
        lineType: this.lineType,
        size: this.size,
        type: this.type,
      })
    },
    dotStyle() {
      const c = this.colorResolved
      if (!c) return undefined
      if (this.hollow) {
        return { borderColor: c, color: c, background: 'transparent' }
      }
      return { background: c, borderColor: c }
    },
  },
}
</script>
