<template>
  <ul :class="rootClass">
    <template v-if="$slots.default">
      <slot />
    </template>
    <template v-else>
      <TimelineItem
        v-for="(item, i) in displayItems"
        :key="item.key != null ? item.key : i"
        :index="i"
        :content="item.content"
        :children="item.children"
        :label="item.label"
        :title="item.title"
        :time="item.time"
        :timestamp="item.timestamp"
        :color="item.color"
        :dot-color="item.dotColor"
        :type="item.type"
        :icon="item.icon"
        :dot="item.dot"
        :loading="Boolean(item.loading)"
        :line-type="item.lineType"
        :hollow="Boolean(item.hollow)"
        :hide-timestamp="Boolean(item.hideTimestamp)"
        :center="Boolean(item.center)"
        :size="item.size"
        :label-align="item.labelAlign"
        :placement="item.placement"
        :position="item.position"
      />
    </template>

    <TimelineItem
      v-if="pendingText != null"
      :index="displayItems.length"
      pending
      :content="pendingText"
      :icon="pendingDot"
      :dot="pendingDot"
    >
      <template v-if="$slots.pendingDot" #dot>
        <slot name="pendingDot" />
      </template>
      <slot name="pending">{{ pendingText }}</slot>
    </TimelineItem>
  </ul>
</template>

<script>
import {
  resolveTimelineAlternateReverse,
  resolveTimelineItems,
  resolveTimelineLayout,
  resolveTimelineMode,
  resolveTimelinePendingText,
  timelineClassName,
} from 'yp-shared'
import TimelineItem from './TimelineItem.vue'

export default {
  name: 'YpTimeline',
  components: { TimelineItem },
  provide() {
    return {
      'yp-timeline-ctx': this.timelineCtx,
    }
  },
  props: {
    items: {
      type: Array,
      default() {
        return []
      },
    },
    pending: [Boolean, String],
    pendingDot: String,
    mode: {
      type: String,
      default: 'left',
    },
    labelAlign: String,
    itemPlacement: String,
    layout: String,
    orientation: String,
    horizontal: Boolean,
    reverse: Boolean,
    theme: {
      type: String,
      default: 'default',
    },
    size: String,
  },
  data() {
    return {
      timelineCtx: {
        mode: { value: 'left' },
        alternateReverse: { value: false },
      },
    }
  },
  computed: {
    layoutResolved() {
      return resolveTimelineLayout(this)
    },
    modeResolved() {
      return resolveTimelineMode(this)
    },
    alternateReverseResolved() {
      return resolveTimelineAlternateReverse(this)
    },
    displayItems() {
      return resolveTimelineItems(this.items, this.reverse)
    },
    pendingText() {
      return resolveTimelinePendingText(this.pending)
    },
    rootClass() {
      return timelineClassName({
        mode: this.modeResolved,
        layout: this.layoutResolved,
        reverse: this.reverse,
        theme: this.theme,
        size: this.size,
        horizontal: this.horizontal,
      })
    },
  },
  watch: {
    modeResolved: {
      immediate: true,
      handler(v) {
        this.timelineCtx.mode.value = v
      },
    },
    alternateReverseResolved: {
      immediate: true,
      handler(v) {
        this.timelineCtx.alternateReverse.value = v
      },
    },
  },
}
</script>
