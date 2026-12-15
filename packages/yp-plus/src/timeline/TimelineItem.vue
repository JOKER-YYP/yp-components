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

<script setup lang="ts">
import { computed, inject, type ComputedRef, type Ref } from 'vue'
import {
  resolveTimelineItemColor,
  resolveTimelineItemContent,
  resolveTimelineItemLabel,
  resolveTimelineItemSide,
  timelineItemClassName,
} from 'yp-shared'

defineOptions({ name: 'YpTimelineItem' })

const props = withDefaults(
  defineProps<{
    content?: string
    children?: string
    label?: string
    title?: string
    time?: string
    timestamp?: string
    color?: string
    dotColor?: string
    type?:
      | 'default'
      | 'primary'
      | 'success'
      | 'info'
      | 'warning'
      | 'error'
      | 'danger'
    icon?: string
    dot?: string
    loading?: boolean
    lineType?: 'default' | 'solid' | 'dashed'
    hollow?: boolean
    hideTimestamp?: boolean
    center?: boolean
    size?: 'normal' | 'large' | 'sm' | 'md' | 'lg'
    labelAlign?:
      | 'left'
      | 'right'
      | 'alternate'
      | 'top'
      | 'bottom'
      | 'start'
      | 'end'
    placement?: 'start' | 'end' | 'left' | 'right' | 'top' | 'bottom'
    position?: 'start' | 'end' | 'left' | 'right'
    index?: number
    pending?: boolean
  }>(),
  {
    loading: false,
    hollow: false,
    hideTimestamp: false,
    center: false,
    index: 0,
    pending: false,
  },
)

const ctx = inject<{
  mode: ComputedRef<'left' | 'right' | 'alternate'> | Ref<'left' | 'right' | 'alternate'>
  alternateReverse: ComputedRef<boolean> | Ref<boolean>
} | null>('yp-timeline-ctx', null)

const contentText = computed(() => resolveTimelineItemContent(props))
const labelText = computed(() => resolveTimelineItemLabel(props))
const iconText = computed(() => props.icon ?? props.dot)
const colorResolved = computed(() => resolveTimelineItemColor(props))

const side = computed(() =>
  resolveTimelineItemSide(
    props.index,
    ctx?.mode.value ?? 'left',
    ctx?.alternateReverse.value ?? false,
    props,
  ),
)

const itemClass = computed(() =>
  timelineItemClassName({
    side: side.value,
    loading: props.loading,
    pending: props.pending,
    hollow: props.hollow,
    center: props.center,
    lineType: props.lineType,
    size: props.size,
    type: props.type,
  }),
)

const dotStyle = computed(() => {
  const c = colorResolved.value
  if (!c) return undefined
  if (props.hollow) {
    return { borderColor: c, color: c, background: 'transparent' }
  }
  return { background: c, borderColor: c }
})
</script>
