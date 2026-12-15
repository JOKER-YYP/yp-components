<template>
  <div ref="rootRef" :class="rootClass" :style="rootStyle">
    <div
      class="yp-watermark__content"
      :style="contentStyle"
    >
      <slot />
    </div>
    <div
      ref="layerRef"
      class="yp-watermark__layer"
      aria-hidden="true"
    />
  </div>
</template>

<script setup lang="ts">
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
  type CSSProperties,
} from 'vue'
import {
  applyWatermarkLayerStyle,
  buildWatermarkDataUrl,
  watermarkClassName,
  type WatermarkBaseProps,
  type WatermarkContent,
  type WatermarkContentConfig,
  type WatermarkFont,
} from 'yp-shared'

defineOptions({ name: 'YpWatermark' })

const props = withDefaults(
  defineProps<{
    content?: WatermarkContent | WatermarkContent[]
    watermarkContent?: WatermarkContentConfig | WatermarkContentConfig[]
    image?: string
    width?: number
    height?: number
    gap?: [number, number]
    x?: number
    y?: number
    xGap?: number
    yGap?: number
    offset?: [number, number]
    xOffset?: number
    yOffset?: number
    rotate?: number
    globalRotate?: number
    font?: WatermarkFont
    fontSize?: number
    fontColor?: string
    fontFamily?: string
    fontStyle?: WatermarkFont['fontStyle']
    fontWeight?: WatermarkFont['fontWeight']
    textAlign?: CanvasTextAlign
    lineHeight?: number
    lineSpace?: number
    alpha?: number
    imageOpacity?: number
    zIndex?: number
    inherit?: boolean
    fullscreen?: boolean
    cross?: boolean
    isRepeat?: boolean
    removable?: boolean
    selectable?: boolean
  }>(),
  {
    content: 'YP',
    rotate: -22,
    zIndex: 9,
    inherit: true,
    fullscreen: false,
    cross: false,
    isRepeat: true,
    removable: true,
    selectable: true,
    gap: () => [100, 100] as [number, number],
  },
)

const emit = defineEmits<{
  remove: []
}>()

const rootRef = ref<HTMLElement | null>(null)
const layerRef = ref<HTMLElement | null>(null)
let painting = false
let suppressMo = false
let mo: MutationObserver | null = null
let readdTimer: ReturnType<typeof setTimeout> | undefined

const rootClass = computed(() =>
  watermarkClassName({
    fullscreen: props.fullscreen,
    selectable: props.selectable,
    inherit: props.inherit,
  }),
)

const rootStyle = computed((): CSSProperties => ({
  // 限制在内容区域内（对齐 Ant）；单元画布已按旋转扩大包围盒，避免字被裁成半截
  overflow: 'hidden',
  position: props.fullscreen ? 'fixed' : 'relative',
  ...(props.fullscreen
    ? { inset: 0, width: '100vw', height: '100vh', zIndex: props.zIndex ?? 9 }
    : null),
}))

const contentStyle = computed((): CSSProperties => ({
  position: 'relative',
  zIndex: 0,
  userSelect: props.selectable === false ? 'none' : undefined,
}))

function paintProps(): WatermarkBaseProps {
  return { ...props }
}

async function paint() {
  if (painting) return
  painting = true
  suppressMo = true
  try {
    const el = layerRef.value
    if (!el) return
    const result = await buildWatermarkDataUrl(paintProps())
    if (!result) {
      el.style.backgroundImage = 'none'
      return
    }
    applyWatermarkLayerStyle(el, result, props)
  } finally {
    painting = false
    // 等浏览器应用完 style 再恢复监听，避免误报 remove
    requestAnimationFrame(() => {
      suppressMo = false
    })
  }
}

function ensureLayer() {
  const root = rootRef.value
  if (!root) return
  suppressMo = true
  let layer = layerRef.value
  if (!layer || !root.contains(layer)) {
    layer = document.createElement('div')
    layer.className = 'yp-watermark__layer'
    layer.setAttribute('aria-hidden', 'true')
    root.appendChild(layer)
    layerRef.value = layer
  }
  void paint()
}

function onMutations(mutations: MutationRecord[]) {
  if (suppressMo || painting) return
  let removed = false
  for (const m of mutations) {
    if (m.type === 'childList') {
      for (const node of Array.from(m.removedNodes)) {
        if (
          node === layerRef.value ||
          (node as HTMLElement)?.classList?.contains('yp-watermark__layer')
        ) {
          removed = true
        }
      }
    }
    if (
      m.type === 'attributes' &&
      m.target === layerRef.value &&
      m.attributeName === 'style'
    ) {
      const el = layerRef.value
      // 仅在背景被清空/篡改时视为异常移除
      if (el && (!el.style.backgroundImage || el.style.backgroundImage === 'none')) {
        removed = true
      }
    }
  }
  if (!removed) return
  emit('remove')
  if (props.removable === false) {
    if (readdTimer) clearTimeout(readdTimer)
    readdTimer = setTimeout(() => {
      ensureLayer()
    }, 16)
  }
}

function bindObserver() {
  unbindObserver()
  const root = rootRef.value
  if (!root || typeof MutationObserver === 'undefined') return
  mo = new MutationObserver(onMutations)
  mo.observe(root, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['style', 'class'],
  })
}

function unbindObserver() {
  mo?.disconnect()
  mo = null
  if (readdTimer) {
    clearTimeout(readdTimer)
    readdTimer = undefined
  }
}

onMounted(async () => {
  await nextTick()
  await paint()
  bindObserver()
})

onBeforeUnmount(() => {
  unbindObserver()
})

watch(
  () =>
    [
      props.content,
      props.watermarkContent,
      props.image,
      props.width,
      props.height,
      props.gap,
      props.x,
      props.y,
      props.xGap,
      props.yGap,
      props.offset,
      props.xOffset,
      props.yOffset,
      props.rotate,
      props.globalRotate,
      props.font,
      props.fontSize,
      props.fontColor,
      props.fontFamily,
      props.fontStyle,
      props.fontWeight,
      props.textAlign,
      props.lineHeight,
      props.lineSpace,
      props.alpha,
      props.imageOpacity,
      props.zIndex,
      props.fullscreen,
      props.cross,
      props.isRepeat,
    ] as const,
  () => {
    void paint()
  },
  { deep: true },
)

defineExpose({
  paint,
})
</script>
