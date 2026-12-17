<template>
  <div :class="rootClass">
    <div v-if="showAvatar" class="yp-bubble__avatar">
      <slot name="avatar">
        <span class="yp-bubble__avatar-fallback">{{ avatarText }}</span>
      </slot>
    </div>
    <div class="yp-bubble__main">
      <div v-if="hasHeader" class="yp-bubble__header">
        <slot name="header">{{ header }}</slot>
      </div>
      <div class="yp-bubble__content">
        <span v-if="loading" class="yp-bubble__loading" aria-label="loading">
          <i /><i /><i />
        </span>
        <slot v-else>{{ content }}</slot>
        <span
          v-if="typing && !loading"
          class="yp-bubble__cursor"
          aria-hidden="true"
        />
      </div>
      <div v-if="hasFooter" class="yp-bubble__footer">
        <slot name="footer">{{ footer }}</slot>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, useSlots } from 'vue'
import {
  bubbleClassName,
  resolveBubblePlacement,
  resolveBubbleShape,
  resolveBubbleShowAvatar,
  resolveBubbleVariant,
  type BubblePlacement,
  type BubbleShape,
  type BubbleVariant,
} from 'yp-shared'

defineOptions({ name: 'YpBubble' })

const props = withDefaults(
  defineProps<{
    placement?: BubblePlacement
    role?: string
    content?: string
    loading?: boolean
    typing?: boolean
    variant?: BubbleVariant
    shape?: BubbleShape
    header?: string
    footer?: string
    avatar?: string | false
  }>(),
  {
    placement: undefined,
    role: undefined,
    content: undefined,
    loading: false,
    typing: false,
    variant: 'filled',
    shape: 'default',
    header: undefined,
    footer: undefined,
    avatar: false,
  },
)

const slots = useSlots()
const placement = computed(() => resolveBubblePlacement(props))
const variant = computed(() => resolveBubbleVariant(props))
const shape = computed(() => resolveBubbleShape(props))
const showAvatar = computed(() => resolveBubbleShowAvatar(props))
const hasHeader = computed(() => Boolean(slots.header) || props.header != null)
const hasFooter = computed(() => Boolean(slots.footer) || props.footer != null)

const avatarText = computed(() => {
  if (typeof props.avatar === 'string' && props.avatar) return props.avatar
  const role = String(props.role || '').toLowerCase()
  if (role === 'user' || role === 'self') return '我'
  if (role === 'ai' || role === 'assistant') return 'AI'
  return '·'
})

const rootClass = computed(() =>
  bubbleClassName({
    placement: placement.value,
    role: props.role,
    variant: variant.value,
    shape: shape.value,
    loading: props.loading === true,
    typing: props.typing === true,
  }),
)
</script>
