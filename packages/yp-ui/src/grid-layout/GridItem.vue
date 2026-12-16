<template>
  <div
    ref="rootRef"
    :class="rootClass"
    :style="itemStyle"
    :data-grid-id="i"
    :draggable="false"
    @pointerdown.capture="onPointerDown"
    @dragstart.prevent
  >
    <div class="yp-grid-item__inner">
      <slot />
    </div>
    <span
      v-if="showResize"
      class="yp-grid-item__resize"
      aria-hidden="true"
      @pointerdown.stop.prevent="onResizeStart"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, inject, onMounted, onUnmounted, ref, watch } from 'vue'
import {
  calcGridItemPosition,
  calcGridWH,
  calcGridXY,
  gridItemClassName,
  type GridLayoutItem,
} from 'yp-shared'
import { gridLayoutContextKey, type GridLayoutContext } from './context'

defineOptions({ name: 'YpGridItem' })

/**
 * isDraggable / isResizable 必须 default: undefined。
 * Vue 对 Boolean prop 未传时会铸成 false，否则会误禁用拖拽。
 */
const props = defineProps({
  i: { type: String, required: true },
  x: { type: Number, default: 0 },
  y: { type: Number, default: 0 },
  w: { type: Number, default: 1 },
  h: { type: Number, default: 1 },
  minW: { type: Number, default: undefined },
  minH: { type: Number, default: undefined },
  maxW: { type: Number, default: undefined },
  maxH: { type: Number, default: undefined },
  static: { type: Boolean, default: false },
  isDraggable: { type: Boolean, default: undefined },
  isResizable: { type: Boolean, default: undefined },
})

const ctx = inject<GridLayoutContext | null>(gridLayoutContextKey, null)
const rootRef = ref<HTMLElement | null>(null)
const dragging = ref(false)
const resizing = ref(false)
const dragOffset = ref({ x: 0, y: 0 })
const dragPos = ref({ left: 0, top: 0 })
const resizeSize = ref({ width: 0, height: 0 })
const activePointerId = ref<number | null>(null)

const layoutItem = computed((): GridLayoutItem => {
  const fromLayout = ctx?.layout.value.find((item) => item.i === props.i)
  return {
    i: props.i,
    x: fromLayout?.x ?? props.x,
    y: fromLayout?.y ?? props.y,
    w: fromLayout?.w ?? props.w,
    h: fromLayout?.h ?? props.h,
    minW: props.minW ?? fromLayout?.minW,
    minH: props.minH ?? fromLayout?.minH,
    maxW: props.maxW ?? fromLayout?.maxW,
    maxH: props.maxH ?? fromLayout?.maxH,
    static: props.static || fromLayout?.static,
    isDraggable: props.isDraggable ?? fromLayout?.isDraggable,
    isResizable: props.isResizable ?? fromLayout?.isResizable,
  }
})

const canDrag = computed(() => {
  if (!ctx || layoutItem.value.static) return false
  // undefined = 跟随 layout / 全局；仅显式 false 禁用
  if (props.isDraggable === false) return false
  if (props.isDraggable == null && layoutItem.value.isDraggable === false) return false
  return ctx.isDraggable.value
})

const showResize = computed(() => {
  if (!ctx || layoutItem.value.static) return false
  if (props.isResizable === false) return false
  if (props.isResizable == null && layoutItem.value.isResizable === false) return false
  return ctx.isResizable.value
})

const pixel = computed(() => {
  if (!ctx) {
    return { left: 0, top: 0, width: 0, height: 0 }
  }
  return calcGridItemPosition(
    layoutItem.value,
    ctx.colWidth.value,
    ctx.rowHeight.value,
    ctx.margin.value,
    ctx.containerPadding.value,
  )
})

const itemStyle = computed(() => {
  if (dragging.value) {
    return {
      transform: `translate(${dragPos.value.left}px, ${dragPos.value.top}px)`,
      width: `${pixel.value.width}px`,
      height: `${pixel.value.height}px`,
      zIndex: 20,
    }
  }
  if (resizing.value) {
    return {
      transform: `translate(${pixel.value.left}px, ${pixel.value.top}px)`,
      width: `${resizeSize.value.width}px`,
      height: `${resizeSize.value.height}px`,
      zIndex: 20,
    }
  }
  return {
    transform: `translate(${pixel.value.left}px, ${pixel.value.top}px)`,
    width: `${pixel.value.width}px`,
    height: `${pixel.value.height}px`,
  }
})

const rootClass = computed(() =>
  gridItemClassName({
    dragging: dragging.value,
    resizing: resizing.value,
    static: layoutItem.value.static,
  }),
)

function asElement(target: EventTarget | null): Element | null {
  if (!target) return null
  if (target instanceof Element) return target
  if (target instanceof Text) return target.parentElement
  return null
}

function matchesHandle(target: EventTarget | null): boolean {
  if (!canDrag.value) return false
  const node = asElement(target)
  if (!node) return false
  const handle = ctx?.dragHandle.value?.trim()
  if (!handle) return true
  return Boolean(node.closest(handle))
}

function onPointerDown(e: PointerEvent) {
  if (e.button !== 0 || dragging.value) return
  const elTarget = asElement(e.target)
  if (elTarget?.closest('.yp-grid-item__resize')) return
  if (!matchesHandle(e.target)) return
  const el = rootRef.value
  if (!el || !ctx) return

  e.preventDefault()
  e.stopPropagation()

  dragging.value = true
  activePointerId.value = e.pointerId
  ctx.setDragging(true, props.i)
  const rect = pixel.value
  dragOffset.value = {
    x: e.clientX - rect.left,
    y: e.clientY - rect.top,
  }
  dragPos.value = { left: rect.left, top: rect.top }

  try {
    el.setPointerCapture(e.pointerId)
  } catch {
    /* ignore */
  }

  document.addEventListener('pointermove', onDragMove, true)
  document.addEventListener('pointerup', onDragEnd, true)
  document.addEventListener('pointercancel', onDragEnd, true)
  // 兼容部分环境 pointer 丢失时仍能结束
  document.addEventListener('mousemove', onMouseMove, true)
  document.addEventListener('mouseup', onMouseUp, true)
}

function applyDragPosition(clientX: number, clientY: number) {
  if (!dragging.value || !ctx) return
  const left = clientX - dragOffset.value.x
  const top = clientY - dragOffset.value.y
  dragPos.value = { left, top }
  const { x, y } = calcGridXY(
    left,
    top,
    ctx.colWidth.value,
    ctx.rowHeight.value,
    ctx.margin.value,
    ctx.containerPadding.value,
    ctx.cols.value,
    layoutItem.value.w,
  )
  ctx.moveItem(props.i, x, y)
}

function onDragMove(e: PointerEvent) {
  if (!dragging.value) return
  if (activePointerId.value != null && e.pointerId !== activePointerId.value) return
  e.preventDefault()
  applyDragPosition(e.clientX, e.clientY)
}

function onMouseMove(e: MouseEvent) {
  if (!dragging.value) return
  e.preventDefault()
  applyDragPosition(e.clientX, e.clientY)
}

function onMouseUp() {
  onDragEnd()
}

function detachDragListeners() {
  const el = rootRef.value
  document.removeEventListener('pointermove', onDragMove, true)
  document.removeEventListener('pointerup', onDragEnd, true)
  document.removeEventListener('pointercancel', onDragEnd, true)
  document.removeEventListener('mousemove', onMouseMove, true)
  document.removeEventListener('mouseup', onMouseUp, true)
  if (el && activePointerId.value != null) {
    try {
      el.releasePointerCapture(activePointerId.value)
    } catch {
      /* ignore */
    }
  }
}

function onDragEnd(e?: PointerEvent) {
  if (!dragging.value) return
  if (
    e &&
    activePointerId.value != null &&
    e.pointerId !== activePointerId.value
  ) {
    return
  }
  const id = props.i
  detachDragListeners()
  dragging.value = false
  activePointerId.value = null
  ctx?.setDragging(false, id)
  ctx?.commitLayout()
}

function onResizeStart(e: PointerEvent) {
  if (!showResize.value || !ctx) return
  resizing.value = true
  ctx.setResizing(true, props.i)
  resizeSize.value = {
    width: pixel.value.width,
    height: pixel.value.height,
  }
  const startX = e.clientX
  const startY = e.clientY
  const startW = pixel.value.width
  const startH = pixel.value.height
  const pointerId = e.pointerId

  const onMove = (ev: PointerEvent) => {
    if (!ctx || ev.pointerId !== pointerId) return
    const width = Math.max(40, startW + (ev.clientX - startX))
    const height = Math.max(40, startH + (ev.clientY - startY))
    resizeSize.value = { width, height }
    const { w, h } = calcGridWH(
      width,
      height,
      ctx.colWidth.value,
      ctx.rowHeight.value,
      ctx.margin.value,
      ctx.cols.value,
      layoutItem.value,
    )
    ctx.resizeItem(props.i, w, h)
  }

  const onUp = (ev: PointerEvent) => {
    if (ev.pointerId !== pointerId) return
    resizing.value = false
    window.removeEventListener('pointermove', onMove)
    window.removeEventListener('pointerup', onUp)
    window.removeEventListener('pointercancel', onUp)
    ctx?.setResizing(false, props.i)
    ctx?.commitLayout()
  }

  window.addEventListener('pointermove', onMove)
  window.addEventListener('pointerup', onUp)
  window.addEventListener('pointercancel', onUp)
}

onMounted(() => {
  if (!ctx) {
    console.warn('[YpGridItem] 必须放在 YpGridLayout 内使用')
    return
  }
  ctx.registerItem(props.i, {
    x: props.x,
    y: props.y,
    w: props.w,
    h: props.h,
    minW: props.minW,
    minH: props.minH,
    maxW: props.maxW,
    maxH: props.maxH,
    static: props.static,
    isDraggable: props.isDraggable,
    isResizable: props.isResizable,
  })
})

onUnmounted(() => {
  onDragEnd()
  ctx?.unregisterItem(props.i)
})

watch(
  () => [props.x, props.y, props.w, props.h, props.static],
  () => {
    ctx?.registerItem(props.i, {
      x: props.x,
      y: props.y,
      w: props.w,
      h: props.h,
      minW: props.minW,
      minH: props.minH,
      maxW: props.maxW,
      maxH: props.maxH,
      static: props.static,
      isDraggable: props.isDraggable,
      isResizable: props.isResizable,
    })
  },
)
</script>
