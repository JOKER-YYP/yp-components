<template>
  <div class="yp-img-crop-host">
    <slot />
    <yp-image-crop
      modal
      :src="previewUrl || undefined"
      :open="open"
      :aspect="aspect"
      :movable="movable"
      :resizable="resizable"
      :zoomable="zoomable"
      :modal-title="modalTitle"
      :view-size="viewSize"
      :crop-box-ratio="cropBoxRatio"
      :min-crop-size="minCropSize"
      :quality="quality"
      :output-type="outputType"
      :min-zoom="minZoom"
      :max-zoom="maxZoom"
      :file-name="fileName"
      @update:open="onOpenUpdate"
      @confirm="onConfirm"
      @cancel="onCancel"
    />
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { YC_IMG_CROP_KEY, type ImgCropOpenFn } from 'yp-shared'
import { ImageCrop } from '../image-crop'

export default Vue.extend({
  name: 'YpImgCrop',
  components: { YpImageCrop: ImageCrop },
  props: {
    aspect: { type: [Number, Boolean], default: 1 },
    movable: { type: Boolean, default: true },
    resizable: { type: Boolean, default: true },
    zoomable: { type: Boolean, default: true },
    modalTitle: { type: String, default: '编辑图片' },
    viewSize: Number,
    cropBoxRatio: { type: Number, default: 0.8 },
    minCropSize: Number,
    quality: Number,
    outputType: { type: String, default: 'image/jpeg' },
    minZoom: { type: Number, default: 1 },
    maxZoom: { type: Number, default: 3 },
    skipNonImage: { type: Boolean, default: true },
  },
  provide(): Record<string, ImgCropOpenFn> {
    return {
      [YC_IMG_CROP_KEY]: (file: File) => this.openCrop(file),
    }
  },
  data() {
    return {
      open: false,
      previewUrl: '',
      fileName: 'cropped.jpg',
      resolveCrop: null as null | ((file: File | false) => void),
    }
  },
  beforeDestroy() {
    this.revokePreview()
  },
  methods: {
    revokePreview() {
      if (this.previewUrl) {
        URL.revokeObjectURL(this.previewUrl)
        this.previewUrl = ''
      }
    },
    async openCrop(file: File): Promise<File | false> {
      if (this.skipNonImage && !file.type.startsWith('image/')) {
        return file
      }
      this.revokePreview()
      this.previewUrl = URL.createObjectURL(file)
      this.fileName = file.name || 'cropped.jpg'
      this.open = true
      return new Promise((resolve) => {
        this.resolveCrop = resolve
      })
    },
    finish(result: File | false) {
      this.open = false
      this.resolveCrop?.(result)
      this.resolveCrop = null
      this.revokePreview()
    },
    onOpenUpdate(v: boolean) {
      if (!v && this.open) this.finish(false)
      else this.open = v
    },
    onConfirm(payload: { file: File }) {
      this.finish(payload.file)
    },
    onCancel() {
      this.finish(false)
    },
  },
})
</script>
