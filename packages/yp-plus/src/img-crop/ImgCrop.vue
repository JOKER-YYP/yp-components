<template>
  <slot />
  <YpImageCrop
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
</template>

<script setup lang="ts">
import { provide, ref } from 'vue'
import { YC_IMG_CROP_KEY, type ImgCropOpenFn } from 'yp-shared'
import { ImageCrop as YpImageCrop } from '../image-crop'

defineOptions({ name: 'YpImgCrop' })

const props = withDefaults(
  defineProps<{
    /** 宽高比；false 为自由比例 */
    aspect?: number | false | null
    movable?: boolean
    resizable?: boolean
    zoomable?: boolean
    modalTitle?: string
    viewSize?: number
    cropBoxRatio?: number
    minCropSize?: number
    quality?: number
    outputType?: string
    minZoom?: number
    maxZoom?: number
    skipNonImage?: boolean
  }>(),
  {
    aspect: 1,
    movable: true,
    resizable: true,
    zoomable: true,
    modalTitle: '编辑图片',
    cropBoxRatio: 0.8,
    outputType: 'image/jpeg',
    minZoom: 1,
    maxZoom: 3,
    skipNonImage: true,
  },
)

const open = ref(false)
const previewUrl = ref('')
const fileName = ref('cropped.jpg')
let resolveCrop: ((file: File | false) => void) | null = null

function revokePreview() {
  if (previewUrl.value) {
    URL.revokeObjectURL(previewUrl.value)
    previewUrl.value = ''
  }
}

const openCrop: ImgCropOpenFn = async (file) => {
  if (props.skipNonImage && !file.type.startsWith('image/')) {
    return file
  }
  revokePreview()
  previewUrl.value = URL.createObjectURL(file)
  fileName.value = file.name || 'cropped.jpg'
  open.value = true
  return new Promise((resolve) => {
    resolveCrop = resolve
  })
}

function finish(result: File | false) {
  open.value = false
  resolveCrop?.(result)
  resolveCrop = null
  revokePreview()
}

function onOpenUpdate(v: boolean) {
  if (!v && open.value) {
    // 点遮罩关闭等同取消
    finish(false)
    return
  }
  open.value = v
}

function onConfirm(payload: { file: File }) {
  finish(payload.file)
}

function onCancel() {
  finish(false)
}

provide(YC_IMG_CROP_KEY, openCrop)
</script>
