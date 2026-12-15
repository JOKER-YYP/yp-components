<template>
  <span :class="rootClass" :style="rootStyle">
    <img
      v-if="showImage"
      :src="displaySrc"
      :srcset="srcSet"
      :alt="alt ?? ''"
      :crossorigin="crossOrigin"
      :draggable="draggable"
      :loading="lazy ? 'lazy' : undefined"
      :style="imgStyle"
      @error="onImgError"
      @load="onImgLoad"
    />
    <span v-else-if="hasIcon" class="yp-avatar__icon">
      <slot name="icon" />
    </span>
    <span
      v-else
      ref="textRef"
      class="yp-avatar__text"
      :style="textScaleStyle"
    >
      <slot>{{ fallbackText }}</slot>
    </span>
  </span>
</template>

<script setup lang="ts">
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  useSlots,
  watch,
  type CSSProperties,
} from 'vue'
import {
  avatarClassName,
  avatarColorStyle,
  avatarSizeStyle,
  avatarTextFromChildren,
  computeAvatarTextScale,
  resolveAvatarObjectFit,
  resolveAvatarSize,
  resolveAvatarSrc,
  type AvatarObjectFit,
  type AvatarShape,
  type AvatarSizeInput,
} from 'yp-shared'
import { useAvatarGroup } from './context'

defineOptions({ name: 'YpAvatar' })

const props = withDefaults(
  defineProps<{
    size?: AvatarSizeInput
    shape?: AvatarShape
    src?: string
    image?: string
    srcSet?: string
    alt?: string
    crossOrigin?: '' | 'anonymous' | 'use-credentials'
    draggable?: boolean
    fit?: AvatarObjectFit
    objectFit?: AvatarObjectFit
    gap?: number
    color?: string
    textColor?: string
    bordered?: boolean
    fallbackSrc?: string
    hideOnLoadFailed?: boolean
    lazy?: boolean
  }>(),
  {
    shape: undefined,
    size: undefined,
    gap: 4,
    hideOnLoadFailed: false,
    lazy: false,
    bordered: false,
  },
)

const emit = defineEmits<{
  error: [e: Event]
  load: [e: Event]
}>()

const slots = useSlots()
const group = useAvatarGroup()

const imgErr = ref(false)
const usingFallbackSrc = ref(false)
const textRef = ref<HTMLElement | null>(null)
const textScale = ref(1)
let resizeObserver: ResizeObserver | null = null

const mergedSize = computed(
  () => props.size ?? group?.value.size ?? ('md' as AvatarSizeInput),
)
const mergedShape = computed(
  () => props.shape ?? group?.value.shape ?? ('circle' as AvatarShape),
)

const resolvedSize = computed(() => resolveAvatarSize(mergedSize.value))
const resolvedSrc = computed(() => resolveAvatarSrc(props))
const objectFit = computed(() => resolveAvatarObjectFit(props))

const displaySrc = computed(() => {
  if (usingFallbackSrc.value && props.fallbackSrc) return props.fallbackSrc
  return resolvedSrc.value
})

const showImage = computed(() => Boolean(displaySrc.value) && !imgErr.value)

const hasIcon = computed(() => Boolean(slots.icon) && !showImage.value)

const fallbackText = computed(() => avatarTextFromChildren(props.alt))

const rootClass = computed(() =>
  avatarClassName({
    size: mergedSize.value,
    sizeToken: resolvedSize.value.token,
    shape: mergedShape.value,
    bordered: props.bordered,
    hasIcon: hasIcon.value,
    isImage: showImage.value,
  }),
)

const rootStyle = computed(() => {
  const sizeStyle = avatarSizeStyle(mergedSize.value)
  const colorStyle = avatarColorStyle(props)
  return { ...sizeStyle, ...colorStyle } as CSSProperties
})

const imgStyle = computed(
  () => ({ objectFit: objectFit.value }) as CSSProperties,
)

const textScaleStyle = computed(
  () =>
    ({
      transform: textScale.value === 1 ? undefined : `scale(${textScale.value})`,
    }) as CSSProperties,
)

function updateTextScale() {
  const el = textRef.value
  const parent = el?.parentElement
  if (!el || !parent || showImage.value || hasIcon.value) {
    textScale.value = 1
    return
  }
  textScale.value = computeAvatarTextScale(
    el.offsetWidth,
    parent.offsetWidth,
    props.gap ?? 4,
  )
}

function bindObserver() {
  resizeObserver?.disconnect()
  resizeObserver = null
  const el = textRef.value
  const parent = el?.parentElement
  if (!el || !parent || typeof ResizeObserver === 'undefined') return
  resizeObserver = new ResizeObserver(() => updateTextScale())
  resizeObserver.observe(el)
  resizeObserver.observe(parent)
  updateTextScale()
}

function onImgError(e: Event) {
  emit('error', e)
  if (!usingFallbackSrc.value && props.fallbackSrc && displaySrc.value !== props.fallbackSrc) {
    usingFallbackSrc.value = true
    imgErr.value = false
    return
  }
  // 失败后隐藏坏图，回退到 icon / children（对齐 Ant/EP/TD）
  imgErr.value = true
  nextTick(() => bindObserver())
}

function onImgLoad(e: Event) {
  emit('load', e)
}

watch(
  () => [resolvedSrc.value, props.srcSet, props.fallbackSrc] as const,
  () => {
    imgErr.value = false
    usingFallbackSrc.value = false
  },
)

watch(
  () => [showImage.value, hasIcon.value, props.gap, props.alt, mergedSize.value] as const,
  async () => {
    await nextTick()
    bindObserver()
  },
)

onMounted(() => {
  bindObserver()
})

onBeforeUnmount(() => {
  resizeObserver?.disconnect()
  resizeObserver = null
})
</script>
