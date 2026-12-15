<template>
  <span
    :class="rootClass"
    :style="wrapperStyle"
    @click="onWrapperClick"
  >
    <img
      v-show="status !== 'error'"
      class="yp-image__img"
      :src="displaySrc"
      :alt="alt"
      :style="imgStyle"
      :loading="nativeLoading"
      :referrerpolicy="referrerPolicyAttr"
      :crossorigin="crossOriginAttr"
      @load="onLoad"
      @error="onError"
    />

    <span v-if="status === 'loading'" class="yp-image__loading">
      <slot name="loading">
        <slot name="placeholder">{{ placeholder || '加载中' }}</slot>
      </slot>
    </span>

    <span v-else-if="status === 'error'" class="yp-image__error">
      <slot name="error">加载失败</slot>
    </span>

    <span
      v-if="overlayContent || $slots.overlay || $slots.overlayContent"
      class="yp-image__overlay"
      @click.stop
    >
      <slot name="overlay">
        <slot name="overlayContent">{{ overlayContent }}</slot>
      </slot>
    </span>

    <span v-if="gallery" class="yp-image__gallery-icon" aria-hidden="true" />
  </span>

  <teleport to="body">
    <div
      v-if="previewOpen"
      :class="imagePreviewClassName(true)"
      :style="{ zIndex: previewZIndex }"
      role="dialog"
      aria-modal="true"
      @click.self="onOverlayClick"
    >
      <button
        type="button"
        class="yp-image-preview__close"
        aria-label="关闭"
        @click="closePreview"
      >
        ×
      </button>

      <button
        v-if="previewImages.length > 1"
        type="button"
        class="yp-image-preview__nav yp-image-preview__nav--prev"
        aria-label="上一张"
        @click.stop="prevImage"
      >
        ‹
      </button>
      <button
        v-if="previewImages.length > 1"
        type="button"
        class="yp-image-preview__nav yp-image-preview__nav--next"
        aria-label="下一张"
        @click.stop="nextImage"
      >
        ›
      </button>

      <div class="yp-image-preview__stage" @click.stop>
        <img
          class="yp-image-preview__img"
          :src="previewImages[previewIndex]"
          :alt="alt"
          :style="previewImgStyle"
        />
      </div>

      <div v-if="showToolbar" class="yp-image-preview__toolbar" @click.stop>
        <button type="button" title="放大" @click="zoomIn">＋</button>
        <button type="button" title="缩小" @click="zoomOut">－</button>
        <button type="button" title="左转" @click="rotateLeft">↺</button>
        <button type="button" title="右转" @click="rotateRight">↻</button>
        <button type="button" title="重置" @click="resetTransform">⟳</button>
        <span class="yp-image-preview__counter"
          >{{ previewIndex + 1 }} / {{ previewImages.length }}</span
        >
      </div>
    </div>
  </teleport>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import {
  imageClassName,
  imagePreviewClassName,
  resolveCloseOnEsc,
  resolveCloseOnOverlay,
  resolveImageCrossOrigin,
  resolveImageFit,
  resolveImageFallbackSrc,
  resolveImageNativeLoading,
  resolveImageReferrerPolicy,
  resolvePreviewEnabled,
  resolvePreviewImages,
  resolvePreviewInitialIndex,
  resolvePreviewScaleBounds,
  resolvePreviewShowToolbar,
  resolvePreviewZIndex,
  toImageCssSize,
  type ImageFit,
  type ImageOverlayTrigger,
  type ImagePreviewConfig,
  type ImageShape,
} from 'yp-shared'

defineOptions({ name: 'YpImage' })

const props = withDefaults(
  defineProps<{
    src?: string
    alt?: string
    fit?: ImageFit
    objectFit?: ImageFit
    position?: string
    shape?: ImageShape
    gallery?: boolean
    preview?: boolean | ImagePreviewConfig
    previewDisabled?: boolean
    previewSrc?: string
    previewSrcList?: string[]
    initialIndex?: number
    width?: number | string
    height?: number | string
    lazy?: boolean
    imgLoading?: 'lazy' | 'eager'
    nativeLoading?: 'lazy' | 'eager'
    fallback?: string
    fallbackSrc?: string
    placeholder?: string
    referrerpolicy?: string
    referrerPolicy?: string
    crossorigin?: '' | 'anonymous' | 'use-credentials'
    crossOrigin?: '' | 'anonymous' | 'use-credentials'
    overlayContent?: string
    overlayTrigger?: ImageOverlayTrigger
    closeOnOverlay?: boolean
    closeOnEsc?: boolean
    zIndex?: number
  }>(),
  {
    fit: 'fill',
    shape: 'square',
    preview: false,
    gallery: false,
    lazy: false,
    overlayTrigger: 'always',
  },
)

const emit = defineEmits<{
  load: [e: Event]
  error: [e: Event]
  'preview-close': []
  'preview-open': []
}>()

const status = ref<'loading' | 'loaded' | 'error'>(props.src ? 'loading' : 'error')
const usedFallback = ref(false)
const previewOpen = ref(false)
const previewIndex = ref(0)
const scale = ref(1)
const rotate = ref(0)

const fitResolved = computed(() => resolveImageFit(props))
const fallbackResolved = computed(() => resolveImageFallbackSrc(props))
const nativeLoading = computed(() => resolveImageNativeLoading(props))
const referrerPolicyAttr = computed(() => resolveImageReferrerPolicy(props))
const crossOriginAttr = computed(() => resolveImageCrossOrigin(props))
const previewable = computed(() => resolvePreviewEnabled(props) && Boolean(props.src))
const previewImages = computed(() => resolvePreviewImages(props))
const previewZIndex = computed(() => resolvePreviewZIndex(props))
const showToolbar = computed(() => resolvePreviewShowToolbar(props))
const scaleBounds = computed(() => resolvePreviewScaleBounds(props))
const canCloseOverlay = computed(() => resolveCloseOnOverlay(props))
const canCloseEsc = computed(() => resolveCloseOnEsc(props))

const displaySrc = computed(() => {
  if (usedFallback.value && fallbackResolved.value) {
    return fallbackResolved.value
  }
  return props.src
})

const rootClass = computed(() =>
  imageClassName({
    shape: props.shape,
    gallery: props.gallery,
    previewable: previewable.value,
    status: status.value,
    overlayTrigger: props.overlayTrigger,
  }),
)

const wrapperStyle = computed(() => ({
  width: toImageCssSize(props.width),
  height: toImageCssSize(props.height),
}))

const imgStyle = computed(() => ({
  objectFit: fitResolved.value,
  objectPosition: props.position,
  width: props.width != null ? '100%' : undefined,
  height: props.height != null ? '100%' : undefined,
}))

const previewImgStyle = computed(() => ({
  transform: `scale(${scale.value}) rotate(${rotate.value}deg)`,
}))

watch(
  () => props.src,
  () => {
    usedFallback.value = false
    status.value = props.src ? 'loading' : 'error'
  },
)

function onLoad(e: Event) {
  status.value = 'loaded'
  emit('load', e)
}

function onError(e: Event) {
  if (!usedFallback.value && fallbackResolved.value && props.src !== fallbackResolved.value) {
    usedFallback.value = true
    status.value = 'loading'
    return
  }
  status.value = 'error'
  emit('error', e)
}

function lockScroll(lock: boolean) {
  if (typeof document === 'undefined') return
  document.body.style.overflow = lock ? 'hidden' : ''
}

function onKeydown(e: KeyboardEvent) {
  if (!previewOpen.value) return
  if (e.key === 'Escape' && canCloseEsc.value) {
    closePreview()
    return
  }
  if (e.key === 'ArrowLeft') prevImage()
  if (e.key === 'ArrowRight') nextImage()
}

function openPreview() {
  if (!previewable.value || !previewImages.value.length) return
  previewIndex.value = Math.min(
    resolvePreviewInitialIndex(props),
    previewImages.value.length - 1,
  )
  resetTransform()
  previewOpen.value = true
  lockScroll(true)
  window.addEventListener('keydown', onKeydown)
  emit('preview-open')
}

function closePreview() {
  if (!previewOpen.value) return
  previewOpen.value = false
  lockScroll(false)
  window.removeEventListener('keydown', onKeydown)
  emit('preview-close')
}

function onWrapperClick() {
  if (!previewable.value) return
  openPreview()
}

function onOverlayClick() {
  if (canCloseOverlay.value) closePreview()
}

function prevImage() {
  const n = previewImages.value.length
  if (n <= 1) return
  previewIndex.value = (previewIndex.value - 1 + n) % n
  resetTransform()
}

function nextImage() {
  const n = previewImages.value.length
  if (n <= 1) return
  previewIndex.value = (previewIndex.value + 1) % n
  resetTransform()
}

function zoomIn() {
  const { max, step } = scaleBounds.value
  scale.value = Math.min(max, +(scale.value + step).toFixed(2))
}

function zoomOut() {
  const { min, step } = scaleBounds.value
  scale.value = Math.max(min, +(scale.value - step).toFixed(2))
}

function rotateLeft() {
  rotate.value -= 90
}

function rotateRight() {
  rotate.value += 90
}

function resetTransform() {
  scale.value = 1
  rotate.value = 0
}

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  lockScroll(false)
})

defineExpose({ openPreview, closePreview })
</script>
