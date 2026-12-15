<template>
  <div v-if="isModal">
    <div v-if="isOpen" class="yp-img-crop" role="presentation">
      <div class="yp-img-crop__mask" @click="onCancel" />
      <div class="yp-img-crop__dialog" role="dialog" aria-modal="true" @click.stop>
        <div class="yp-img-crop__header">
          <span class="yp-img-crop__title">{{ modalTitle }}</span>
          <button type="button" class="yp-img-crop__close" aria-label="关闭" @click="onCancel">×</button>
        </div>
        <div class="yp-img-crop__body">
          <div
            class="yp-img-crop__stage"
            :style="stageStyle"
            @mousedown="onStagePointerDown"
            @mousemove="onStagePointerMove"
            @mouseup="onStagePointerUp"
            @mouseleave="onStagePointerUp"
          >
            <img
              v-if="src"
              class="yp-img-crop__image"
              :src="src"
              alt=""
              draggable="false"
              :style="imageStyle"
            />
            <div class="yp-img-crop__shade" />
            <div
              class="yp-img-crop__box"
              :class="{ 'yp-img-crop__box--resizable': resizable }"
              :style="cropBoxStyle"
            >
              <span
                v-for="handle in handles"
                v-show="resizable"
                :key="handle"
                class="yp-img-crop__handle"
                :class="'yp-img-crop__handle--' + handle"
                @mousedown.stop.prevent="hitHandle($event, handle)"
              />
            </div>
          </div>
          <div v-if="zoomable" class="yp-img-crop__zoom">
            <span>缩放</span>
            <input
              type="range"
              :min="minZoom"
              :max="maxZoom"
              step="0.01"
              :value="zoom"
              :style="zoomSliderStyle"
              @input="onZoomInput"
            />
          </div>
        </div>
        <div class="yp-img-crop__footer">
          <button type="button" class="yp-btn yp-btn--default" @click="onCancel">取消</button>
          <button type="button" class="yp-btn yp-btn--primary" @click="onConfirm">确定</button>
        </div>
      </div>
    </div>
  </div>
  <div v-else class="yp-image-crop">
    <div
      class="yp-img-crop__stage"
      :style="stageStyle"
      @mousedown="onStagePointerDown"
      @mousemove="onStagePointerMove"
      @mouseup="onStagePointerUp"
      @mouseleave="onStagePointerUp"
    >
      <img
        v-if="src"
        class="yp-img-crop__image"
        :src="src"
        alt=""
        draggable="false"
        :style="imageStyle"
      />
      <div class="yp-img-crop__shade" />
      <div
        class="yp-img-crop__box"
        :class="{ 'yp-img-crop__box--resizable': resizable }"
        :style="cropBoxStyle"
      >
        <span
          v-for="handle in handles"
          v-show="resizable"
          :key="handle"
          class="yp-img-crop__handle"
          :class="'yp-img-crop__handle--' + handle"
          @mousedown.stop.prevent="hitHandle($event, handle)"
        />
      </div>
    </div>
    <div v-if="zoomable" class="yp-img-crop__zoom">
      <span>缩放</span>
      <input
        type="range"
        :min="minZoom"
        :max="maxZoom"
        step="0.01"
        :value="zoom"
        :style="zoomSliderStyle"
        @input="onZoomInput"
      />
    </div>
    <div v-if="showActions" class="yp-image-crop__actions">
      <button type="button" class="yp-btn yp-btn--default" @click="onCancel">取消</button>
      <button type="button" class="yp-btn yp-btn--primary" @click="onConfirm">确定</button>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import {
  IMAGE_CROP_HANDLES,
  blobToImageFile,
  createInitialCropRect,
  cropImageByRect,
  getImageDrawRect,
  loadImageFromSrc,
  moveCropRect,
  resizeCropRect,
  resolveImageCropAspect,
  resolveImageCropMinSize,
  resolveImageCropOpen,
  resolveImageCropViewSize,
  resolveImgCropQuality,
  type CropRect,
  type CropResizeHandle,
} from 'yp-shared'

export default Vue.extend({
  name: 'YpImageCrop',
  props: {
    src: String,
    aspect: { type: [Number, Boolean], default: 1 },
    movable: { type: Boolean, default: true },
    resizable: { type: Boolean, default: true },
    zoomable: { type: Boolean, default: true },
    modal: Boolean,
    modalTitle: { type: String, default: '编辑图片' },
    open: { type: Boolean, default: undefined },
    visible: { type: Boolean, default: undefined },
    viewSize: Number,
    cropBoxRatio: { type: Number, default: 0.8 },
    minCropSize: Number,
    quality: Number,
    outputType: { type: String, default: 'image/jpeg' },
    minZoom: { type: Number, default: 1 },
    maxZoom: { type: Number, default: 3 },
    defaultZoom: { type: Number, default: 1 },
    showActions: { type: Boolean, default: true },
    fileName: { type: String, default: 'cropped.jpg' },
  },
  data() {
    const viewSize = resolveImageCropViewSize(this)
    const aspect = resolveImageCropAspect(this)
    return {
      handles: IMAGE_CROP_HANDLES,
      zoom: this.defaultZoom as number,
      offsetX: 0,
      offsetY: 0,
      crop: createInitialCropRect(viewSize, aspect, this.cropBoxRatio) as CropRect,
      naturalW: 0,
      naturalH: 0,
      sourceImage: null as HTMLImageElement | null,
      drag: null as null | {
        type: 'image' | 'move' | 'resize'
        x: number
        y: number
        ox?: number
        oy?: number
        start?: CropRect
        handle?: CropResizeHandle
      },
    }
  },
  computed: {
    viewSizeResolved(): number {
      return resolveImageCropViewSize(this)
    },
    aspectResolved(): number | false {
      return resolveImageCropAspect(this)
    },
    minCrop(): number {
      return resolveImageCropMinSize(this)
    },
    qualityResolved(): number {
      return resolveImgCropQuality(this)
    },
    isModal(): boolean {
      return Boolean(this.modal)
    },
    isOpen(): boolean {
      return this.isModal ? resolveImageCropOpen(this) : true
    },
    stageStyle(): Record<string, string> {
      return {
        width: `${this.viewSizeResolved}px`,
        height: `${this.viewSizeResolved}px`,
      }
    },
    imageStyle(): Record<string, string> {
      if (!this.naturalW || !this.naturalH) return { display: 'none' }
      const draw = getImageDrawRect(
        this.naturalW,
        this.naturalH,
        this.viewSizeResolved,
        this.zoom,
        this.offsetX,
        this.offsetY,
      )
      return {
        width: `${draw.width}px`,
        height: `${draw.height}px`,
        left: `${draw.x}px`,
        top: `${draw.y}px`,
      }
    },
    cropBoxStyle(): Record<string, string> {
      return {
        left: `${this.crop.x}px`,
        top: `${this.crop.y}px`,
        width: `${this.crop.width}px`,
        height: `${this.crop.height}px`,
      }
    },
    zoomSliderStyle(): Record<string, string> {
      const min = this.minZoom
      const max = this.maxZoom
      const span = Math.max(0.0001, max - min)
      const pct = Math.min(100, Math.max(0, ((this.zoom - min) / span) * 100))
      return { '--yp-zoom-progress': `${pct}%` }
    },
  },
  watch: {
    src: {
      immediate: true,
      handler(v: string | undefined) {
        void this.loadSrc(v)
      },
    },
    aspectResolved() {
      this.crop = createInitialCropRect(
        this.viewSizeResolved,
        this.aspectResolved,
        this.cropBoxRatio,
      )
    },
  },
  methods: {
    resetView() {
      this.zoom = this.defaultZoom
      this.offsetX = 0
      this.offsetY = 0
      this.crop = createInitialCropRect(
        this.viewSizeResolved,
        this.aspectResolved,
        this.cropBoxRatio,
      )
    },
    async loadSrc(src?: string) {
      this.sourceImage = null
      this.naturalW = 0
      this.naturalH = 0
      if (!src) return
      try {
        const img = await loadImageFromSrc(src)
        this.sourceImage = img
        this.naturalW = img.naturalWidth
        this.naturalH = img.naturalHeight
        this.resetView()
      } catch {
        this.sourceImage = null
      }
    },
    closeModal() {
      this.$emit('update:open', false)
      this.$emit('update:visible', false)
      this.$emit('openChange', false)
    },
    async exportCrop() {
      if (!this.sourceImage) return null
      const blob = await cropImageByRect(this.sourceImage, {
        viewSize: this.viewSizeResolved,
        crop: this.crop,
        zoom: this.zoom,
        offsetX: this.offsetX,
        offsetY: this.offsetY,
        quality: this.qualityResolved,
        outputType: this.outputType,
      })
      return {
        blob,
        file: blobToImageFile(blob, this.fileName, this.outputType),
      }
    },
    async onConfirm() {
      try {
        const result = await this.exportCrop()
        if (!result) {
          this.$emit('cancel')
          this.closeModal()
          return
        }
        this.$emit('confirm', result)
        this.closeModal()
      } catch {
        this.$emit('cancel')
        this.closeModal()
      }
    },
    onCancel() {
      this.$emit('cancel')
      this.closeModal()
    },
    onZoomInput(e: Event) {
      this.zoom = Number((e.target as HTMLInputElement).value)
    },
    hitHandle(e: MouseEvent, handle: CropResizeHandle) {
      if (!this.resizable) return
      this.drag = {
        type: 'resize',
        x: e.clientX,
        y: e.clientY,
        start: { ...this.crop },
        handle,
      }
    },
    onStagePointerDown(e: MouseEvent) {
      if (e.button !== 0) return
      const target = e.target as HTMLElement
      if (target.classList && target.classList.contains('yp-img-crop__handle')) return
      if (target.closest && target.closest('.yp-img-crop__box') && this.movable) {
        this.drag = { type: 'move', x: e.clientX, y: e.clientY, start: { ...this.crop } }
      } else {
        this.drag = {
          type: 'image',
          x: e.clientX,
          y: e.clientY,
          ox: this.offsetX,
          oy: this.offsetY,
        }
      }
    },
    onStagePointerMove(e: MouseEvent) {
      const d = this.drag
      if (!d) return
      const dx = e.clientX - d.x
      const dy = e.clientY - d.y
      if (d.type === 'image') {
        this.offsetX = (d.ox || 0) + dx
        this.offsetY = (d.oy || 0) + dy
        return
      }
      if (d.type === 'move' && d.start) {
        this.crop = moveCropRect(d.start, dx, dy, this.viewSizeResolved)
        this.$emit('change', { ...this.crop })
        return
      }
      if (d.type === 'resize' && d.start && d.handle) {
        this.crop = resizeCropRect(
          d.start,
          d.handle,
          dx,
          dy,
          this.viewSizeResolved,
          this.minCrop,
          this.aspectResolved,
        )
        this.$emit('change', { ...this.crop })
      }
    },
    onStagePointerUp() {
      this.drag = null
    },
  },
})
</script>
