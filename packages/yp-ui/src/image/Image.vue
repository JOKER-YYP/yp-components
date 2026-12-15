<template>
  <span :class="rootClass" :style="wrapperStyle" @click="onWrapperClick">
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
      <button type="button" class="yp-image-preview__close" aria-label="关闭" @click="closePreview">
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

<script>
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
} from 'yp-shared'

export default {
  name: 'YpImage',
  props: {
    src: String,
    alt: String,
    fit: { type: String, default: 'fill' },
    objectFit: String,
    position: String,
    shape: { type: String, default: 'square' },
    gallery: { type: Boolean, default: false },
    preview: { type: [Boolean, Object], default: false },
    previewDisabled: { type: Boolean, default: false },
    previewSrc: String,
    previewSrcList: Array,
    initialIndex: Number,
    width: [String, Number],
    height: [String, Number],
    lazy: { type: Boolean, default: false },
    imgLoading: String,
    nativeLoading: String,
    fallback: String,
    fallbackSrc: String,
    placeholder: String,
    referrerpolicy: String,
    referrerPolicy: String,
    crossorigin: String,
    crossOrigin: String,
    overlayContent: String,
    overlayTrigger: { type: String, default: 'always' },
    closeOnOverlay: { type: Boolean, default: undefined },
    closeOnEsc: { type: Boolean, default: undefined },
    zIndex: Number,
  },
  data() {
    return {
      status: this.src ? 'loading' : 'error',
      usedFallback: false,
      previewOpen: false,
      previewIndex: 0,
      scale: 1,
      rotate: 0,
    }
  },
  computed: {
    fitResolved() {
      return resolveImageFit(this)
    },
    fallbackResolved() {
      return resolveImageFallbackSrc(this)
    },
    nativeLoading() {
      return resolveImageNativeLoading(this)
    },
    referrerPolicyAttr() {
      return resolveImageReferrerPolicy(this)
    },
    crossOriginAttr() {
      return resolveImageCrossOrigin(this)
    },
    previewable() {
      return resolvePreviewEnabled(this) && Boolean(this.src)
    },
    previewImages() {
      return resolvePreviewImages(this)
    },
    previewZIndex() {
      return resolvePreviewZIndex(this)
    },
    showToolbar() {
      return resolvePreviewShowToolbar(this)
    },
    scaleBounds() {
      return resolvePreviewScaleBounds(this)
    },
    canCloseOverlay() {
      return resolveCloseOnOverlay(this)
    },
    canCloseEsc() {
      return resolveCloseOnEsc(this)
    },
    displaySrc() {
      if (this.usedFallback && this.fallbackResolved) {
        return this.fallbackResolved
      }
      return this.src
    },
    rootClass() {
      return imageClassName({
        shape: this.shape,
        gallery: this.gallery,
        previewable: this.previewable,
        status: this.status,
        overlayTrigger: this.overlayTrigger,
      })
    },
    wrapperStyle() {
      return {
        width: toImageCssSize(this.width),
        height: toImageCssSize(this.height),
      }
    },
    imgStyle() {
      return {
        objectFit: this.fitResolved,
        objectPosition: this.position,
        width: this.width != null ? '100%' : undefined,
        height: this.height != null ? '100%' : undefined,
      }
    },
    previewImgStyle() {
      return {
        transform: `scale(${this.scale}) rotate(${this.rotate}deg)`,
      }
    },
  },
  watch: {
    src() {
      this.usedFallback = false
      this.status = this.src ? 'loading' : 'error'
    },
  },
  beforeDestroy() {
    window.removeEventListener('keydown', this.onKeydown)
    this.lockScroll(false)
  },
  methods: {
    imagePreviewClassName,
    onLoad(e) {
      this.status = 'loaded'
      this.$emit('load', e)
    },
    onError(e) {
      if (
        !this.usedFallback &&
        this.fallbackResolved &&
        this.src !== this.fallbackResolved
      ) {
        this.usedFallback = true
        this.status = 'loading'
        return
      }
      this.status = 'error'
      this.$emit('error', e)
    },
    lockScroll(lock) {
      if (typeof document === 'undefined') return
      document.body.style.overflow = lock ? 'hidden' : ''
    },
    onKeydown(e) {
      if (!this.previewOpen) return
      if (e.key === 'Escape' && this.canCloseEsc) {
        this.closePreview()
        return
      }
      if (e.key === 'ArrowLeft') this.prevImage()
      if (e.key === 'ArrowRight') this.nextImage()
    },
    openPreview() {
      if (!this.previewable || !this.previewImages.length) return
      this.previewIndex = Math.min(
        resolvePreviewInitialIndex(this),
        this.previewImages.length - 1,
      )
      this.resetTransform()
      this.previewOpen = true
      this.lockScroll(true)
      window.addEventListener('keydown', this.onKeydown)
      this.$emit('preview-open')
    },
    closePreview() {
      if (!this.previewOpen) return
      this.previewOpen = false
      this.lockScroll(false)
      window.removeEventListener('keydown', this.onKeydown)
      this.$emit('preview-close')
    },
    onWrapperClick() {
      if (!this.previewable) return
      this.openPreview()
    },
    onOverlayClick() {
      if (this.canCloseOverlay) this.closePreview()
    },
    prevImage() {
      const n = this.previewImages.length
      if (n <= 1) return
      this.previewIndex = (this.previewIndex - 1 + n) % n
      this.resetTransform()
    },
    nextImage() {
      const n = this.previewImages.length
      if (n <= 1) return
      this.previewIndex = (this.previewIndex + 1) % n
      this.resetTransform()
    },
    zoomIn() {
      const { max, step } = this.scaleBounds
      this.scale = Math.min(max, +(this.scale + step).toFixed(2))
    },
    zoomOut() {
      const { min, step } = this.scaleBounds
      this.scale = Math.max(min, +(this.scale - step).toFixed(2))
    },
    rotateLeft() {
      this.rotate -= 90
    },
    rotateRight() {
      this.rotate += 90
    },
    resetTransform() {
      this.scale = 1
      this.rotate = 0
    },
  },
}
</script>
