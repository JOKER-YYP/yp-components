<template>
  <div ref="rootRef" :class="rootClass" :style="mergedRootStyle">
    <div
      ref="wrapRef"
      :class="wrapClass"
      :style="mergedWrapStyle"
      :tabindex="tabindex"
      @scroll="onScroll"
    >
      <component :is="viewTag" ref="viewRef" :class="viewClass" :style="mergedViewStyle">
        <slot />
      </component>
    </div>

    <template v-if="!native && !disabled">
      <div
        v-show="thumbY.visible"
        class="yp-scrollbar__bar yp-scrollbar__bar--vertical"
        @mousedown="onTrackY"
      >
        <div
          class="yp-scrollbar__thumb yp-scrollbar__thumb--vertical"
          :style="thumbYStyle"
          @mousedown.stop="onThumbYDown"
        />
      </div>
      <div
        v-show="thumbX.visible"
        class="yp-scrollbar__bar yp-scrollbar__bar--horizontal"
        @mousedown="onTrackX"
      >
        <div
          class="yp-scrollbar__thumb yp-scrollbar__thumb--horizontal"
          :style="thumbXStyle"
          @mousedown.stop="onThumbXDown"
        />
      </div>
    </template>

    <template v-if="maskSet.size">
      <div
        v-for="edge in maskEdges"
        :key="edge"
        class="yp-scrollbar__mask"
        :class="`yp-scrollbar__mask--${edge}`"
        :data-active="maskActive[edge] ? '' : undefined"
      />
    </template>
  </div>
</template>

<script setup lang="ts">
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  reactive,
  ref,
  watch,
  type CSSProperties,
} from 'vue'
import {
  collectEndReached,
  computeScrollbarThumb,
  readScrollbarValues,
  resolveScrollbarMasks,
  resolveScrollbarMinThumb,
  resolveScrollbarNoResize,
  resolveScrollbarTag,
  resolveScrollbarTrigger,
  resolveScrollbarViewClass,
  resolveScrollbarViewStyle,
  resolveScrollbarWrapClass,
  resolveScrollbarXScrollable,
  scrollbarClassName,
  scrollbarRootStyle,
  scrollbarScrollBy,
  scrollbarScrollTo,
  scrollbarScrollToEdge,
  scrollbarSetScrollLeft,
  scrollbarSetScrollTop,
  scrollbarViewClassName,
  scrollbarWrapClassName,
  type ScrollbarDirection,
  type ScrollbarMask,
  type ScrollbarScrollBehavior,
  type ScrollbarSizeToken,
  type ScrollbarTrigger,
  type ScrollbarVisibility,
} from 'yp-shared'

defineOptions({ name: 'YpScrollbar' })

const props = withDefaults(
  defineProps<{
    height?: number | string
    maxHeight?: number | string
    width?: number | string
    maxWidth?: number | string
    native?: boolean
    always?: boolean
    trigger?: ScrollbarTrigger
    visibility?: ScrollbarVisibility
    xScrollable?: boolean
    disabled?: boolean
    noresize?: boolean
    autoresize?: boolean
    minSize?: number
    thumbMinSize?: number
    size?: ScrollbarSizeToken
    wrapClass?: string
    wrapClassName?: string
    wrapStyle?: string | Record<string, string | number>
    viewClass?: string
    viewClassName?: string
    contentClass?: string
    viewStyle?: string | Record<string, string | number>
    contentStyle?: string | Record<string, string | number>
    tag?: string
    viewTag?: string
    yPlacement?: 'left' | 'right'
    xPlacement?: 'top' | 'bottom'
    distance?: number
    mask?: ScrollbarMask
    tabindex?: number | string
  }>(),
  {
    native: false,
    always: false,
    xScrollable: true,
    disabled: false,
    noresize: false,
    yPlacement: 'right',
    xPlacement: 'bottom',
    distance: 0,
    tag: 'div',
  },
)

const emit = defineEmits<{
  scroll: [payload: { scrollTop: number; scrollLeft: number }]
  endReached: [direction: ScrollbarDirection]
  'end-reached': [direction: ScrollbarDirection]
}>()

const rootRef = ref<HTMLElement | null>(null)
const wrapRef = ref<HTMLElement | null>(null)
const viewRef = ref<HTMLElement | null>(null)
const dragging = ref(false)
const thumbY = reactive({ size: 0, offset: 0, visible: false, ratio: 1 })
const thumbX = reactive({ size: 0, offset: 0, visible: false, ratio: 1 })
const maskActive = reactive({
  top: false,
  bottom: false,
  left: false,
  right: false,
})

const triggerMode = computed(() => resolveScrollbarTrigger(props))
const minThumb = computed(() => resolveScrollbarMinThumb(props))
const viewTag = computed(() => resolveScrollbarTag(props))
const xScroll = computed(() => resolveScrollbarXScrollable(props.xScrollable))
const skipResize = computed(() => resolveScrollbarNoResize(props))
const maskSet = computed(() => resolveScrollbarMasks(props.mask))
const maskEdges = computed(() => Array.from(maskSet.value))

const rootClass = computed(() =>
  scrollbarClassName({
    native: props.native,
    disabled: props.disabled,
    trigger: triggerMode.value,
    yPlacement: props.yPlacement,
    xPlacement: props.xPlacement,
    vertical: thumbY.visible,
    horizontal: thumbX.visible,
    dragging: dragging.value,
  }),
)

const wrapClass = computed(() =>
  scrollbarWrapClassName(resolveScrollbarWrapClass(props)),
)
const viewClass = computed(() =>
  scrollbarViewClassName(resolveScrollbarViewClass(props)),
)

const mergedRootStyle = computed(
  () =>
    ({
      ...scrollbarRootStyle(props),
    }) as CSSProperties,
)

const mergedWrapStyle = computed(() => {
  const base: CSSProperties = {
    overflowX: props.disabled ? 'hidden' : xScroll.value ? 'auto' : 'hidden',
    overflowY: props.disabled ? 'hidden' : 'auto',
  }
  const extra = props.wrapStyle
  if (!extra) return base
  if (typeof extra === 'string') return base
  return { ...base, ...(extra as CSSProperties) }
})

const mergedViewStyle = computed(() => {
  const extra = resolveScrollbarViewStyle(props)
  if (!extra || typeof extra === 'string') return undefined
  return extra as CSSProperties
})

const thumbYStyle = computed(
  () =>
    ({
      height: `${thumbY.size}px`,
      transform: `translateY(${thumbY.offset}px)`,
    }) as CSSProperties,
)
const thumbXStyle = computed(
  () =>
    ({
      width: `${thumbX.size}px`,
      transform: `translateX(${thumbX.offset}px)`,
    }) as CSSProperties,
)

let resizeObserver: ResizeObserver | null = null
let dragAxis: 'y' | 'x' | null = null
let dragStart = 0
let dragScrollStart = 0
const lastEnded = new Set<ScrollbarDirection>()

function update() {
  const wrap = wrapRef.value
  if (!wrap) return
  const y = computeScrollbarThumb(
    wrap.clientHeight,
    wrap.scrollHeight,
    wrap.scrollTop,
    minThumb.value,
  )
  const x = computeScrollbarThumb(
    wrap.clientWidth,
    wrap.scrollWidth,
    wrap.scrollLeft,
    minThumb.value,
  )
  Object.assign(thumbY, y)
  Object.assign(thumbX, x)

  if (maskSet.value.size) {
    const ends = new Set(collectEndReached(wrap, 0))
    maskActive.top = maskSet.value.has('top') && !ends.has('top') && y.visible
    maskActive.bottom =
      maskSet.value.has('bottom') && !ends.has('bottom') && y.visible
    maskActive.left = maskSet.value.has('left') && !ends.has('left') && x.visible
    maskActive.right =
      maskSet.value.has('right') && !ends.has('right') && x.visible
  }
}

function emitEndReached() {
  const wrap = wrapRef.value
  if (!wrap) return
  const dirs = collectEndReached(wrap, props.distance ?? 0)
  for (const d of dirs) {
    if (lastEnded.has(d)) continue
    lastEnded.add(d)
    emit('endReached', d)
    emit('end-reached', d)
  }
  for (const d of Array.from(lastEnded)) {
    if (!dirs.includes(d)) lastEnded.delete(d)
  }
}

function onScroll() {
  const wrap = wrapRef.value
  if (!wrap) return
  emit('scroll', {
    scrollTop: wrap.scrollTop,
    scrollLeft: wrap.scrollLeft,
  })
  update()
  emitEndReached()
}

function scrollTo(options: ScrollToOptions | number, yCoord?: number) {
  scrollbarScrollTo(wrapRef.value, options, yCoord)
}

function scrollBy(options: ScrollToOptions | number, yCoord?: number) {
  scrollbarScrollBy(wrapRef.value, options, yCoord)
}

function setScrollTop(top: number, behavior: ScrollbarScrollBehavior = 'smooth') {
  scrollbarSetScrollTop(wrapRef.value, top, behavior)
}

function setScrollLeft(
  left: number,
  behavior: ScrollbarScrollBehavior = 'smooth',
) {
  scrollbarSetScrollLeft(wrapRef.value, left, behavior)
}

function scrollToEdge(
  position: ScrollbarDirection,
  behavior: ScrollbarScrollBehavior = 'smooth',
) {
  scrollbarScrollToEdge(wrapRef.value, position, behavior)
}

function getValues() {
  return readScrollbarValues(wrapRef.value)
}

function onTrackY(e: MouseEvent) {
  const wrap = wrapRef.value
  const target = e.currentTarget as HTMLElement
  if (!wrap || !thumbY.visible) return
  const rect = target.getBoundingClientRect()
  const offset = e.clientY - rect.top - thumbY.size / 2
  const maxOffset = Math.max(0, wrap.clientHeight - thumbY.size)
  const ratio = maxOffset <= 0 ? 0 : offset / maxOffset
  wrap.scrollTop = ratio * (wrap.scrollHeight - wrap.clientHeight)
}

function onTrackX(e: MouseEvent) {
  const wrap = wrapRef.value
  const target = e.currentTarget as HTMLElement
  if (!wrap || !thumbX.visible) return
  const rect = target.getBoundingClientRect()
  const offset = e.clientX - rect.left - thumbX.size / 2
  const maxOffset = Math.max(0, wrap.clientWidth - thumbX.size)
  const ratio = maxOffset <= 0 ? 0 : offset / maxOffset
  wrap.scrollLeft = ratio * (wrap.scrollWidth - wrap.clientWidth)
}

function onThumbYDown(e: MouseEvent) {
  if (props.disabled) return
  e.preventDefault()
  dragging.value = true
  dragAxis = 'y'
  dragStart = e.clientY
  dragScrollStart = wrapRef.value?.scrollTop ?? 0
  window.addEventListener('mousemove', onDragMove)
  window.addEventListener('mouseup', onDragUp)
}

function onThumbXDown(e: MouseEvent) {
  if (props.disabled) return
  e.preventDefault()
  dragging.value = true
  dragAxis = 'x'
  dragStart = e.clientX
  dragScrollStart = wrapRef.value?.scrollLeft ?? 0
  window.addEventListener('mousemove', onDragMove)
  window.addEventListener('mouseup', onDragUp)
}

function onDragMove(e: MouseEvent) {
  const wrap = wrapRef.value
  if (!wrap || !dragAxis) return
  if (dragAxis === 'y') {
    const delta = e.clientY - dragStart
    const maxOffset = Math.max(0, wrap.clientHeight - thumbY.size)
    const maxScroll = wrap.scrollHeight - wrap.clientHeight
    const ratio = maxOffset <= 0 ? 0 : maxScroll / maxOffset
    wrap.scrollTop = dragScrollStart + delta * ratio
  } else {
    const delta = e.clientX - dragStart
    const maxOffset = Math.max(0, wrap.clientWidth - thumbX.size)
    const maxScroll = wrap.scrollWidth - wrap.clientWidth
    const ratio = maxOffset <= 0 ? 0 : maxScroll / maxOffset
    wrap.scrollLeft = dragScrollStart + delta * ratio
  }
}

function onDragUp() {
  dragging.value = false
  dragAxis = null
  window.removeEventListener('mousemove', onDragMove)
  window.removeEventListener('mouseup', onDragUp)
}

function bindObserver() {
  resizeObserver?.disconnect()
  resizeObserver = null
  if (skipResize.value || typeof ResizeObserver === 'undefined') return
  resizeObserver = new ResizeObserver(() => update())
  if (wrapRef.value) resizeObserver.observe(wrapRef.value)
  const view = (viewRef.value as unknown as { $el?: HTMLElement })?.$el
    ?? viewRef.value
  if (view instanceof HTMLElement) resizeObserver.observe(view)
}

onMounted(() => {
  nextTick(() => {
    update()
    bindObserver()
  })
})

onBeforeUnmount(() => {
  resizeObserver?.disconnect()
  onDragUp()
})

watch(
  () => [
    props.height,
    props.maxHeight,
    props.width,
    props.maxWidth,
    props.native,
    props.disabled,
    props.xScrollable,
    props.minSize,
    props.thumbMinSize,
    props.mask,
  ],
  () => nextTick(update),
)

watch(skipResize, () => nextTick(bindObserver))

defineExpose({
  scrollTo,
  scrollBy,
  setScrollTop,
  setScrollLeft,
  scrollToEdge,
  update,
  getValues,
  wrapRef,
  handleScroll: onScroll,
})
</script>
