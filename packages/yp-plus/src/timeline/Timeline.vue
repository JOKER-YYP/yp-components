<template>
  <ul :class="rootClass">
    <template v-if="$slots.default">
      <slot />
    </template>
    <template v-else>
      <TimelineItem
        v-for="(item, i) in displayItems"
        :key="item.key ?? i"
        :index="i"
        :content="item.content as string | undefined"
        :children="item.children as string | undefined"
        :label="item.label as string | undefined"
        :title="item.title as string | undefined"
        :time="item.time as string | undefined"
        :timestamp="item.timestamp as string | undefined"
        :color="item.color as string | undefined"
        :dot-color="item.dotColor as string | undefined"
        :type="item.type as any"
        :icon="item.icon as string | undefined"
        :dot="item.dot as string | undefined"
        :loading="Boolean(item.loading)"
        :line-type="item.lineType as any"
        :hollow="Boolean(item.hollow)"
        :hide-timestamp="Boolean(item.hideTimestamp)"
        :center="Boolean(item.center)"
        :size="item.size as any"
        :label-align="item.labelAlign as any"
        :placement="item.placement as any"
        :position="item.position as any"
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

<script setup lang="ts">
import { computed, provide } from 'vue'
import {
  resolveTimelineAlternateReverse,
  resolveTimelineItems,
  resolveTimelineLayout,
  resolveTimelineMode,
  resolveTimelinePendingText,
  timelineClassName,
  type TimelineItemBase,
} from 'yp-shared'
import TimelineItem from './TimelineItem.vue'

defineOptions({ name: 'YpTimeline' })

const props = withDefaults(
  defineProps<{
    items?: Array<Record<string, unknown>>
    pending?: boolean | string
    pendingDot?: string
    mode?:
      | 'left'
      | 'right'
      | 'alternate'
      | 'start'
      | 'end'
      | 'same'
      | 'alternate-reverse'
    labelAlign?:
      | 'left'
      | 'right'
      | 'alternate'
      | 'top'
      | 'bottom'
      | 'start'
      | 'end'
    itemPlacement?: 'left' | 'right'
    layout?: 'vertical' | 'horizontal'
    orientation?: 'vertical' | 'horizontal'
    horizontal?: boolean
    reverse?: boolean
    theme?: 'default' | 'dot'
    size?: string
  }>(),
  {
    items: () => [],
    mode: 'left',
    reverse: false,
    theme: 'default',
    horizontal: false,
  },
)

const layoutResolved = computed(() => resolveTimelineLayout(props))
const modeResolved = computed(() => resolveTimelineMode(props))
const alternateReverse = computed(() => resolveTimelineAlternateReverse(props))
const displayItems = computed(() =>
  resolveTimelineItems(props.items as TimelineItemBase[] | undefined, props.reverse),
)
const pendingText = computed(() => resolveTimelinePendingText(props.pending))

provide('yp-timeline-ctx', {
  mode: modeResolved,
  alternateReverse,
  layout: layoutResolved,
  theme: computed(() => props.theme),
  size: computed(() => props.size),
})

const rootClass = computed(() =>
  timelineClassName({
    ...props,
    mode: modeResolved.value,
    layout: layoutResolved.value,
  }),
)
</script>
