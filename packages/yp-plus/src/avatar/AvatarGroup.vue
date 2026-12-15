<template>
  <div :class="rootClass" :style="rootStyle">
    <template v-for="(child, i) in visible" :key="i">
      <component :is="child" />
    </template>
    <span
      v-if="rest > 0"
      class="yp-avatar yp-avatar--overflow"
      :class="overflowClass"
      :style="overflowStyle"
    >+{{ rest }}</span>
  </div>
</template>

<script setup lang="ts">
import { Comment, Fragment, computed, useSlots, type CSSProperties, type VNode } from 'vue'
import {
  avatarGroupClassName,
  avatarSizeStyle,
  resolveAvatarGroupMax,
  resolveAvatarSize,
  type AvatarGroupCascading,
  type AvatarShape,
  type AvatarSizeInput,
} from 'yp-shared'
import { provideAvatarGroup } from './context'

defineOptions({ name: 'YpAvatarGroup' })

const props = withDefaults(
  defineProps<{
    gap?: number
    max?: number
    maxCount?: number
    size?: AvatarSizeInput
    shape?: AvatarShape
    cascading?: AvatarGroupCascading
  }>(),
  {
    gap: -8,
    cascading: 'right-up',
  },
)

const slots = useSlots()

provideAvatarGroup(
  computed(() => ({
    size: props.size,
    shape: props.shape,
  })),
)

function flat(nodes: VNode[] | undefined): VNode[] {
  if (!nodes) return []
  const out: VNode[] = []
  for (const n of nodes) {
    if (n.type === Comment) continue
    if (n.type === Fragment && Array.isArray(n.children)) {
      out.push(...flat(n.children as VNode[]))
    } else {
      out.push(n)
    }
  }
  return out
}

const children = computed(() => flat(slots.default?.()))
const maxN = computed(() => {
  const m = resolveAvatarGroupMax(props)
  return m ?? children.value.length
})
const visible = computed(() => children.value.slice(0, maxN.value))
const rest = computed(() => Math.max(0, children.value.length - maxN.value))

const rootClass = computed(() =>
  avatarGroupClassName({ cascading: props.cascading }),
)

const rootStyle = computed(
  () =>
    ({
      '--yp-avatar-gap': String(props.gap ?? -8),
    }) as CSSProperties,
)

const sizeResolved = computed(() => resolveAvatarSize(props.size ?? 'md'))

const overflowClass = computed(() => {
  const token = sizeResolved.value.token
  return [
    token && `yp-avatar--${token}`,
    (props.shape === 'square' || props.shape === 'round') && 'yp-avatar--square',
  ].filter(Boolean)
})

const overflowStyle = computed(() => avatarSizeStyle(props.size) as CSSProperties | undefined)
</script>
