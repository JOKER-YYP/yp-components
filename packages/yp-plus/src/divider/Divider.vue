<template>
  <div
    :class="classes"
    :style="inlineStyle"
    role="separator"
    :aria-orientation="resolved.direction"
  >
    <template v-if="showText">
      <div class="yp-divider__line yp-divider__line--left" aria-hidden="true" />
      <span class="yp-divider__text">
        <slot>{{ content }}</slot>
      </span>
      <div class="yp-divider__line yp-divider__line--right" aria-hidden="true" />
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, useSlots } from 'vue'
import {
  dividerClassName,
  dividerInlineStyle,
  resolveDividerProps,
  type DividerBaseProps,
  type DividerBorderStyle,
  type DividerContentPosition,
  type DividerDirection,
  type DividerSize,
} from 'yp-shared'

defineOptions({ name: 'YpDivider' })

const props = withDefaults(
  defineProps<{
    direction?: DividerDirection
    type?: DividerDirection
    layout?: DividerDirection
    orientation?: DividerDirection
    vertical?: boolean
    contentPosition?: DividerContentPosition
    titlePlacement?: DividerContentPosition
    align?: DividerContentPosition
    dashed?: boolean
    borderStyle?: DividerBorderStyle
    variant?: DividerBorderStyle
    plain?: boolean
    size?: DividerSize
    orientationMargin?: number | string
    content?: string
  }>(),
  {
    dashed: false,
    plain: false,
  },
)

const slots = useSlots()
const resolved = computed(() => resolveDividerProps(props as DividerBaseProps))
const hasSlot = computed(() => Boolean(slots.default?.()?.length))
const showText = computed(
  () =>
    resolved.value.direction === 'horizontal' &&
    (hasSlot.value || (props.content != null && props.content !== '')),
)
const classes = computed(() =>
  dividerClassName(props as DividerBaseProps, { hasContent: showText.value }),
)
const inlineStyle = computed(() => dividerInlineStyle(props as DividerBaseProps))
</script>
