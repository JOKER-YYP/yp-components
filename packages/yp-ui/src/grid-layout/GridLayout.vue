<template>
  <div ref="rootRef" :class="rootClass" :style="rootStyle">
    <slot />
    <div
      v-if="placeholderVisible && placeholderStyle"
      class="yp-grid-item yp-grid-item--placeholder"
      :style="placeholderStyle"
      aria-hidden="true"
    />
  </div>
</template>

<script setup lang="ts">
import {
  computed,
  nextTick,
  onMounted,
  onUnmounted,
  provide,
  ref,
  watch,
} from 'vue'
import {
  calcGridColWidth,
  calcGridContainerHeight,
  calcGridItemPosition,
  cloneGridLayout,
  compactGridLayout,
  findGridItem,
  gridLayoutClassName,
  gridLayoutEqual,
  moveGridItem,
  normalizeGridItem,
  resizeGridItem,
  resolveGridCols,
  resolveGridCompactType,
  resolveGridContainerPadding,
  resolveGridDraggable,
  resolveGridMargin,
  resolveGridResizable,
  resolveGridRowHeight,
  type GridCompactType,
  type GridLayoutItem,
} from 'yp-shared'
import {
  gridLayoutContextKey,
  type GridItemRegisterPayload,
  type GridLayoutContext,
} from './context'

defineOptions({ name: 'YpGridLayout' })

const props = withDefaults(
  defineProps<{
    cols?: number
    rowHeight?: number
    margin?: [number, number] | number
    containerPadding?: [number, number] | number | null
    layout?: GridLayoutItem[]
    compactType?: GridCompactType
    isDraggable?: boolean
    isResizable?: boolean
    dragHandle?: string
    preventCollision?: boolean
    maxRows?: number
    autoSize?: boolean
  }>(),
  {
    cols: 12,
    rowHeight: 48,
    margin: () => [16, 16] as [number, number],
    containerPadding: undefined,
    layout: () => [],
    compactType: 'vertical',
    isDraggable: true,
    isResizable: false,
    dragHandle: '.yp-grid-item__drag',
    preventCollision: false,
    maxRows: 0,
    autoSize: true,
  },
)

const emit = defineEmits<{
  'update:layout': [layout: GridLayoutItem[]]
  layoutChange: [layout: GridLayoutItem[]]
  dragStart: [id: string, layout: GridLayoutItem[]]
  drag: [id: string, layout: GridLayoutItem[]]
  dragEnd: [id: string, layout: GridLayoutItem[]]
  resizeStart: [id: string, layout: GridLayoutItem[]]
  resize: [id: string, layout: GridLayoutItem[]]
  resizeEnd: [id: string, layout: GridLayoutItem[]]
}>()

const rootRef = ref<HTMLElement | null>(null)
const containerWidth = ref(0)
const innerLayout = ref<GridLayoutItem[]>(cloneGridLayout(props.layout || []))
const dragging = ref(false)
const resizing = ref(false)
const activeId = ref<string | null>(null)

const cols = computed(() => resolveGridCols(props))
const rowHeight = computed(() => resolveGridRowHeight(props))
const margin = computed(() => resolveGridMargin(props))
const containerPadding = computed(() => resolveGridContainerPadding(props))
const compactType = computed(() => resolveGridCompactType(props))
const isDraggable = computed(() => resolveGridDraggable(props))
const isResizable = computed(() => resolveGridResizable(props))
const dragHandle = computed(() => props.dragHandle || '')

const colWidth = computed(() =>
  calcGridColWidth(
    containerWidth.value || 1,
    cols.value,
    margin.value,
    containerPadding.value,
  ),
)

const containerHeight = computed(() =>
  calcGridContainerHeight(
    innerLayout.value,
    rowHeight.value,
    margin.value,
    containerPadding.value,
  ),
)

const rootClass = computed(() =>
  gridLayoutClassName({
    dragging: dragging.value,
    resizing: resizing.value,
  }),
)

const rootStyle = computed(() => ({
  height: props.autoSize === false ? undefined : `${containerHeight.value}px`,
  minHeight: `${containerHeight.value}px`,
}))

const placeholderItem = computed(() => {
  if (!activeId.value) return null
  return findGridItem(innerLayout.value, activeId.value) ?? null
})

const placeholderVisible = computed(
  () => (dragging.value || resizing.value) && Boolean(placeholderItem.value),
)

const placeholderStyle = computed(() => {
  const item = placeholderItem.value
  if (!item) return null
  const pos = calcGridItemPosition(
    item,
    colWidth.value,
    rowHeight.value,
    margin.value,
    containerPadding.value,
  )
  return {
    transform: `translate(${pos.left}px, ${pos.top}px)`,
    width: `${pos.width}px`,
    height: `${pos.height}px`,
  }
})

function emitLayout(next: GridLayoutItem[]) {
  if (gridLayoutEqual(next, innerLayout.value)) return
  innerLayout.value = next
  emit('update:layout', cloneGridLayout(next))
  emit('layoutChange', cloneGridLayout(next))
}

function syncFromProps() {
  const next = compactGridLayout(
    (props.layout || []).map((item) => normalizeGridItem(item, cols.value)),
    compactType.value,
    cols.value,
  )
  if (!gridLayoutEqual(next, innerLayout.value)) {
    innerLayout.value = next
  }
}

watch(
  () => props.layout,
  () => {
    if (dragging.value || resizing.value) return
    syncFromProps()
  },
  { deep: true },
)

watch([cols, compactType], () => {
  const next = compactGridLayout(innerLayout.value, compactType.value, cols.value)
  emitLayout(next)
})

function measure() {
  if (!rootRef.value) return
  containerWidth.value = rootRef.value.clientWidth
}

let ro: ResizeObserver | null = null

onMounted(() => {
  syncFromProps()
  nextTick(() => {
    measure()
    if (containerWidth.value <= 0) {
      requestAnimationFrame(measure)
    }
    if (typeof ResizeObserver !== 'undefined' && rootRef.value) {
      ro = new ResizeObserver(() => measure())
      ro.observe(rootRef.value)
    }
  })
  window.addEventListener('resize', measure)
})

onUnmounted(() => {
  ro?.disconnect()
  window.removeEventListener('resize', measure)
})

function registerItem(i: string, payload: GridItemRegisterPayload) {
  const existing = findGridItem(innerLayout.value, i)
  if (existing) {
    const merged = normalizeGridItem(
      {
        ...existing,
        minW: payload.minW ?? existing.minW,
        minH: payload.minH ?? existing.minH,
        maxW: payload.maxW ?? existing.maxW,
        maxH: payload.maxH ?? existing.maxH,
        static: payload.static ?? existing.static,
        isDraggable: payload.isDraggable ?? existing.isDraggable,
        isResizable: payload.isResizable ?? existing.isResizable,
      },
      cols.value,
    )
    if (!gridLayoutEqual([merged], [existing])) {
      const next = innerLayout.value.map((item) => (item.i === i ? merged : item))
      innerLayout.value = compactGridLayout(next, compactType.value, cols.value)
    }
    return
  }
  const created = normalizeGridItem({ i, ...payload }, cols.value)
  const next = compactGridLayout(
    [...innerLayout.value, created],
    compactType.value,
    cols.value,
  )
  emitLayout(next)
}

function unregisterItem(i: string) {
  if (!findGridItem(innerLayout.value, i)) return
  emitLayout(innerLayout.value.filter((item) => item.i !== i))
}

function moveItem(i: string, x: number, y: number) {
  const next = moveGridItem(
    innerLayout.value,
    i,
    x,
    y,
    cols.value,
    compactType.value,
    props.preventCollision,
  )
  if (gridLayoutEqual(next, innerLayout.value)) return
  emitLayout(next)
  if (activeId.value) emit('drag', i, cloneGridLayout(next))
}

function resizeItem(i: string, w: number, h: number) {
  const next = resizeGridItem(
    innerLayout.value,
    i,
    w,
    h,
    cols.value,
    compactType.value,
  )
  if (gridLayoutEqual(next, innerLayout.value)) return
  emitLayout(next)
  if (activeId.value) emit('resize', i, cloneGridLayout(next))
}

function setDragging(next: boolean, id: string | null) {
  const prevId = activeId.value
  dragging.value = next
  activeId.value = next ? id : null
  if (next && id) emit('dragStart', id, cloneGridLayout(innerLayout.value))
  if (!next && (id || prevId)) {
    emit('dragEnd', (id || prevId) as string, cloneGridLayout(innerLayout.value))
  }
}

function setResizing(next: boolean, id: string | null) {
  const prevId = activeId.value
  resizing.value = next
  activeId.value = next ? id : null
  if (next && id) emit('resizeStart', id, cloneGridLayout(innerLayout.value))
  if (!next && (id || prevId)) {
    emit('resizeEnd', (id || prevId) as string, cloneGridLayout(innerLayout.value))
  }
}

function commitLayout() {
  const next = compactGridLayout(innerLayout.value, compactType.value, cols.value)
  emitLayout(next)
  nextTick(measure)
}

const context: GridLayoutContext = {
  cols,
  rowHeight,
  margin,
  containerPadding,
  colWidth,
  layout: innerLayout,
  isDraggable,
  isResizable,
  dragHandle,
  compactType,
  registerItem,
  unregisterItem,
  moveItem,
  resizeItem,
  setDragging,
  setResizing,
  commitLayout,
}

provide(gridLayoutContextKey, context)
</script>
