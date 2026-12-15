<template>
  <Teleport v-if="isModal" to="body">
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
            @pointerdown="onStagePointerDown"
            @pointermove="onStagePointerMove"
            @pointerup="onStagePointerUp"
            @pointercancel="onStagePointerUp"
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
                :class="`yp-img-crop__handle--${handle}`"
                @pointerdown="(e) => hitHandle(e, handle)"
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
  </Teleport>

  <div v-else class="yp-image-crop">
    <div
      class="yp-img-crop__stage"
      :style="stageStyle"
      @pointerdown="onStagePointerDown"
      @pointermove="onStagePointerMove"
      @pointerup="onStagePointerUp"
      @pointercancel="onStagePointerUp"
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
          :class="`yp-img-crop__handle--${handle}`"
          @pointerdown="(e) => hitHandle(e, handle)"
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

<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch, type CSSProperties } from 'vue'
import {
  IMAGE_CROP_HANDLES,
  blobToImageFile,
  clampCropRect,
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

defineOptions({ name: 'YpImageCrop' })

const props = withDefaults(
  defineProps<{
    src?: string
    /** 宽高比；false/null 为自由比例 */
    aspect?: number | false | null
    movable?: boolean
    resizable?: boolean
    zoomable?: boolean
    modal?: boolean
    modalTitle?: string
    open?: boolean
    visible?: boolean
    viewSize?: number
    cropBoxRatio?: number
    minCropSize?: number
    quality?: number
    outputType?: string
    minZoom?: number
    maxZoom?: number
    defaultZoom?: number
    showActions?: boolean
    fileName?: string
  }>(),
  {
    aspect: 1,
    movable: true,
    resizable: true,
    zoomable: true,
    modal: false,
    modalTitle: '编辑图片',
    cropBoxRatio: 0.8,
    outputType: 'image/jpeg',
    minZoom: 1,
    maxZoom: 3,
    defaultZoom: 1,
    showActions: true,
    fileName: 'cropped.jpg',
  },
)

const emit = defineEmits<{
  'update:open': [boolean]
  'update:visible': [boolean]
  confirm: [payload: { blob: Blob; file: File }]
  cancel: []
  change: [crop: CropRect]
}>()

const handles = IMAGE_CROP_HANDLES
const viewSize = computed(() => resolveImageCropViewSize(props))
const aspect = computed(() => resolveImageCropAspect(props))
const minCrop = computed(() => resolveImageCropMinSize(props))
const quality = computed(() => resolveImgCropQuality(props))
const isModal = computed(() => Boolean(props.modal))
const isOpen = computed(() => (isModal.value ? resolveImageCropOpen(props) : true))
const stageStyle = computed(() => ({
  width: `${viewSize.value}px`,
  height: `${viewSize.value}px`,
}))

const zoom = ref(props.defaultZoom)
const offsetX = ref(0)
const offsetY = ref(0)
const crop = ref<CropRect>(createInitialCropRect(viewSize.value, aspect.value, props.cropBoxRatio))
const naturalW = ref(0)
const naturalH = ref(0)
const sourceImage = ref<HTMLImageElement | null>(null)

type DragMode =
  | { type: 'image'; x: number; y: number; ox: number; oy: number }
  | { type: 'move'; x: number; y: number; start: CropRect }
  | { type: 'resize'; x: number; y: number; start: CropRect; handle: CropResizeHandle }

const drag = ref<DragMode | null>(null)

function resetView() {
  zoom.value = props.defaultZoom ?? 1
  offsetX.value = 0
  offsetY.value = 0
  crop.value = createInitialCropRect(viewSize.value, aspect.value, props.cropBoxRatio)
}

async function loadSrc(src?: string) {
  sourceImage.value = null
  naturalW.value = 0
  naturalH.value = 0
  if (!src) return
  try {
    const img = await loadImageFromSrc(src)
    sourceImage.value = img
    naturalW.value = img.naturalWidth
    naturalH.value = img.naturalHeight
    resetView()
  } catch {
    sourceImage.value = null
  }
}

watch(
  () => props.src,
  (v) => {
    void loadSrc(v)
  },
  { immediate: true },
)

watch(aspect, () => {
  crop.value = createInitialCropRect(viewSize.value, aspect.value, props.cropBoxRatio)
})

watch(viewSize, (size) => {
  crop.value = clampCropRect(
    createInitialCropRect(size, aspect.value, props.cropBoxRatio),
    size,
    minCrop.value,
  )
})

const imageStyle = computed((): CSSProperties => {
  if (!naturalW.value || !naturalH.value) return { display: 'none' }
  const draw = getImageDrawRect(
    naturalW.value,
    naturalH.value,
    viewSize.value,
    zoom.value,
    offsetX.value,
    offsetY.value,
  )
  return {
    width: `${draw.width}px`,
    height: `${draw.height}px`,
    left: `${draw.x}px`,
    top: `${draw.y}px`,
  }
})

const cropBoxStyle = computed((): CSSProperties => ({
  left: `${crop.value.x}px`,
  top: `${crop.value.y}px`,
  width: `${crop.value.width}px`,
  height: `${crop.value.height}px`,
}))

const zoomSliderStyle = computed((): CSSProperties => {
  const min = props.minZoom ?? 1
  const max = props.maxZoom ?? 3
  const span = Math.max(0.0001, max - min)
  const pct = Math.min(100, Math.max(0, ((zoom.value - min) / span) * 100))
  return { '--yp-zoom-progress': `${pct}%` } as CSSProperties
})

function closeModal(next = false) {
  emit('update:open', next)
  emit('update:visible', next)
}

async function exportCrop(): Promise<{ blob: Blob; file: File } | null> {
  if (!sourceImage.value) return null
  const blob = await cropImageByRect(sourceImage.value, {
    viewSize: viewSize.value,
    crop: crop.value,
    zoom: zoom.value,
    offsetX: offsetX.value,
    offsetY: offsetY.value,
    quality: quality.value,
    outputType: props.outputType,
  })
  return {
    blob,
    file: blobToImageFile(blob, props.fileName, props.outputType),
  }
}

async function onConfirm() {
  try {
    const result = await exportCrop()
    if (!result) {
      emit('cancel')
      closeModal(false)
      return
    }
    emit('confirm', result)
    closeModal(false)
  } catch {
    emit('cancel')
    closeModal(false)
  }
}

function onCancel() {
  emit('cancel')
  closeModal(false)
}

function onZoomInput(e: Event) {
  zoom.value = Number((e.target as HTMLInputElement).value)
}

function hitHandle(e: PointerEvent, handle: CropResizeHandle) {
  if (!props.resizable) return
  e.stopPropagation()
  e.preventDefault()
  drag.value = {
    type: 'resize',
    x: e.clientX,
    y: e.clientY,
    start: { ...crop.value },
    handle,
  }
  ;(e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId)
}

function onStagePointerDown(e: PointerEvent) {
  if (e.button != null && e.button !== 0) return
  const target = e.target as HTMLElement
  if (target.closest?.('.yp-img-crop__handle')) return

  if (target.closest?.('.yp-img-crop__box') && props.movable) {
    drag.value = {
      type: 'move',
      x: e.clientX,
      y: e.clientY,
      start: { ...crop.value },
    }
  } else {
    drag.value = {
      type: 'image',
      x: e.clientX,
      y: e.clientY,
      ox: offsetX.value,
      oy: offsetY.value,
    }
  }
  ;(e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId)
}

function onStagePointerMove(e: PointerEvent) {
  const d = drag.value
  if (!d) return
  const dx = e.clientX - d.x
  const dy = e.clientY - d.y
  if (d.type === 'image') {
    offsetX.value = d.ox + dx
    offsetY.value = d.oy + dy
    return
  }
  if (d.type === 'move') {
    crop.value = moveCropRect(d.start, dx, dy, viewSize.value)
    emit('change', { ...crop.value })
    return
  }
  crop.value = resizeCropRect(
    d.start,
    d.handle,
    dx,
    dy,
    viewSize.value,
    minCrop.value,
    aspect.value,
  )
  emit('change', { ...crop.value })
}

function onStagePointerUp() {
  drag.value = null
}

defineExpose({
  getCropBlob: async () => (await exportCrop())?.blob ?? null,
  getCropFile: async (name?: string) => {
    const r = await exportCrop()
    if (!r) return null
    if (!name) return r.file
    return blobToImageFile(r.blob, name, props.outputType)
  },
  reset: resetView,
})

onBeforeUnmount(() => {
  drag.value = null
})
</script>
