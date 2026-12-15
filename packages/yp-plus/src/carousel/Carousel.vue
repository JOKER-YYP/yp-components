<template>
  <div
    ref="rootRef"
    :class="rootClass"
    :style="rootStyle"
    tabindex="0"
    role="region"
    aria-roledescription="carousel"
    @mouseenter="onMouseEnter"
    @mouseleave="onMouseLeave"
    @focusin="onMouseEnter"
    @focusout="onMouseLeave"
    @keydown="onKeydown"
    @wheel.passive="onWheel"
  >
    <div class="yp-carousel__body" :style="bodyStyle">
      <div
        ref="viewportRef"
        class="yp-carousel__viewport"
        :class="{ 'yp-carousel__viewport--dragging': dragging }"
        @pointerdown="onPointerDown"
      >
        <div
          ref="trackRef"
          class="yp-carousel__track"
          :style="trackStyle"
          @transitionend="onTransitionEnd"
        >
          <div
            v-for="(slide, i) in renderSlides"
            :key="slide.key"
            :class="slideClass(slide)"
            :style="slideStyle(slide, i)"
            :aria-hidden="slide.realIndex !== activeIndex ? 'true' : 'false'"
            @click="onSlideClick(slide)"
          >
            <component :is="slide.vnode" />
          </div>
        </div>
      </div>

      <button
        v-if="navResolved.showArrows"
        type="button"
        class="yp-carousel__arrow yp-carousel__arrow--prev"
        aria-label="上一张"
        :disabled="!loopResolved && activeIndex <= 0"
        @click="prev('click')"
      >
        <slot name="arrow-prev">
          <svg class="yp-carousel__arrow-icon" viewBox="0 0 24 24" aria-hidden="true">
            <path
              v-if="isVertical"
              d="M5.3 14.7a1 1 0 0 1 0-1.4l6-6a1 1 0 0 1 1.4 0l6 6a1 1 0 1 1-1.4 1.4L12 9.4l-5.3 5.3a1 1 0 0 1-1.4 0Z"
              fill="currentColor"
            />
            <path
              v-else
              d="M14.7 5.3a1 1 0 0 1 0 1.4L9.4 12l5.3 5.3a1 1 0 1 1-1.4 1.4l-6-6a1 1 0 0 1 0-1.4l6-6a1 1 0 0 1 1.4 0Z"
              fill="currentColor"
            />
          </svg>
        </slot>
      </button>
      <button
        v-if="navResolved.showArrows"
        type="button"
        class="yp-carousel__arrow yp-carousel__arrow--next"
        aria-label="下一张"
        :disabled="!loopResolved && activeIndex >= slideCount - 1"
        @click="next('click')"
      >
        <slot name="arrow-next">
          <svg class="yp-carousel__arrow-icon" viewBox="0 0 24 24" aria-hidden="true">
            <path
              v-if="isVertical"
              d="M5.3 9.3a1 1 0 0 1 1.4 0L12 14.6l5.3-5.3a1 1 0 1 1 1.4 1.4l-6 6a1 1 0 0 1-1.4 0l-6-6a1 1 0 0 1 0-1.4Z"
              fill="currentColor"
            />
            <path
              v-else
              d="M9.3 5.3a1 1 0 0 1 1.4 0l6 6a1 1 0 0 1 0 1.4l-6 6a1 1 0 1 1-1.4-1.4l5.3-5.3-5.3-5.3a1 1 0 0 1 0-1.4Z"
              fill="currentColor"
            />
          </svg>
        </slot>
      </button>

      <!-- 内侧指示器 -->
      <div
        v-if="canShowPag && pagPlacement === 'inside'"
        class="yp-carousel__pagination yp-carousel__pagination--inside"
        :class="pagSideClass"
        :style="pagWrapStyleInside"
      >
        <template v-if="pagType === 'fraction'">
          <span class="yp-carousel__fraction" :style="fractionStyleInside">
            {{ activeIndex + 1 }} / {{ slideCount }}
          </span>
        </template>
        <template v-else-if="pagType === 'progressbar'">
          <div class="yp-carousel__progress" :style="progressTrackStyleInside">
            <div class="yp-carousel__progress-fill" :style="progressFillStyle" />
          </div>
        </template>
        <template v-else>
          <button
            v-for="i in slideCount"
            :key="'dot-in-' + i"
            type="button"
            class="yp-carousel__dot"
            :class="{
              'yp-carousel__dot--active': i - 1 === activeIndex,
              'yp-carousel__dot--bar': isBarPag,
            }"
            :style="dotStyle(i - 1, true)"
            :aria-label="`切换到第 ${i} 项`"
            @click="onDotClick(i - 1)"
            @mouseenter="onDotHover(i - 1)"
          ></button>
        </template>
      </div>
    </div>

    <!-- 外侧指示器 -->
    <div
      v-if="canShowPag && pagPlacement === 'outside'"
      class="yp-carousel__pagination yp-carousel__pagination--outside"
      :class="pagSideClass"
      :style="pagWrapStyleOutside"
    >
      <template v-if="pagType === 'fraction'">
        <span class="yp-carousel__fraction" :style="fractionStyleOutside">
          {{ activeIndex + 1 }} / {{ slideCount }}
        </span>
      </template>
      <template v-else-if="pagType === 'progressbar'">
        <div class="yp-carousel__progress" :style="progressTrackStyleOutside">
          <div class="yp-carousel__progress-fill" :style="progressFillStyle" />
        </div>
      </template>
      <template v-else>
        <button
          v-for="i in slideCount"
          :key="'dot-out-' + i"
          type="button"
          class="yp-carousel__dot"
          :class="{
            'yp-carousel__dot--active': i - 1 === activeIndex,
            'yp-carousel__dot--bar': isBarPag,
          }"
          :style="dotStyle(i - 1, false)"
          :aria-label="`切换到第 ${i} 项`"
          @click="onDotClick(i - 1)"
          @mouseenter="onDotHover(i - 1)"
        ></button>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  Comment,
  Fragment,
  Text,
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  useSlots,
  watch,
  type CSSProperties,
  type VNode,
} from 'vue'
import {
  carouselClassName,
  carouselSlideClassName,
  carouselCoverflowSlideStyle,
  clampCarouselIndex,
  resolveCarouselAutoplay,
  resolveCarouselCoverflow,
  resolveCarouselDirection,
  resolveCarouselEffect,
  resolveCarouselHeight,
  resolveCarouselInitialIndex,
  resolveCarouselLoop,
  resolveCarouselNavigation,
  resolveCarouselPagination,
  resolveCarouselRewind,
  resolveCarouselSpeed,
  type CarouselArrowMode,
  type CarouselAutoplayConfig,
  type CarouselChangeSource,
  type CarouselCoverflowConfig,
  type CarouselDirection,
  type CarouselDotPlacement,
  type CarouselEffect,
  type CarouselIndicatorPosition,
  type CarouselNavigationConfig,
  type CarouselPaginationConfig,
  type CarouselTrigger,
  type CarouselType,
} from 'yp-shared'

defineOptions({ name: 'YpCarousel' })

const props = withDefaults(
  defineProps<{
    current?: number
    modelValue?: number
    defaultCurrent?: number
    initialSlide?: number
    initialIndex?: number
    direction?: CarouselDirection
    vertical?: boolean
    height?: string | number
    autoHeight?: boolean
    adaptiveHeight?: boolean
    effect?: CarouselEffect
    animation?: 'slide' | 'fade'
    speed?: number
    duration?: number
    type?: CarouselType
    cardScale?: number
    coverflow?: boolean | CarouselCoverflowConfig
    coverflowRotate?: number
    coverflowDepth?: number
    coverflowStretch?: number
    coverflowScale?: number
    loop?: boolean
    infinite?: boolean
    loopMode?: 'seamless' | 'rewind'
    rewind?: boolean
    autoplay?: boolean | CarouselAutoplayConfig
    autoplaySpeed?: number
    interval?: number
    pauseOnHover?: boolean
    stopOnHover?: boolean
    arrows?: CarouselArrowMode
    arrow?: CarouselArrowMode
    navigation?: boolean | CarouselNavigationConfig
    showArrow?: boolean
    dots?: boolean
    pagination?: boolean | CarouselPaginationConfig
    indicatorPosition?: CarouselIndicatorPosition
    dotPlacement?: CarouselDotPlacement
    dotPosition?: CarouselDotPlacement | 'left' | 'right'
    showDots?: boolean
    trigger?: CarouselTrigger
    slidesPerView?: number
    slidesPerGroup?: number
    spaceBetween?: number
    centeredSlides?: boolean
    allowTouchMove?: boolean
    draggable?: boolean
    grabCursor?: boolean
    threshold?: number
    resistanceRatio?: number
    touchRatio?: number
    keyboard?: boolean
    mousewheel?: boolean
    enabled?: boolean
  }>(),
  {
    type: 'default',
    cardScale: 0.83,
    loop: true,
    dots: true,
    trigger: 'hover',
    slidesPerView: 1,
    slidesPerGroup: 1,
    spaceBetween: 0,
    centeredSlides: false,
    allowTouchMove: true,
    draggable: true,
    grabCursor: false,
    threshold: 10,
    resistanceRatio: 0.85,
    touchRatio: 1,
    keyboard: false,
    mousewheel: false,
    enabled: true,
  },
)

const emit = defineEmits<{
  'update:modelValue': [index: number]
  'update:current': [index: number]
  change: [current: number, prev: number]
  beforeChange: [current: number, next: number]
  afterChange: [current: number]
  slideChange: [index: number]
  transitionStart: []
  transitionEnd: []
}>()

const slots = useSlots()
const rootRef = ref<HTMLElement | null>(null)
const viewportRef = ref<HTMLElement | null>(null)
const trackRef = ref<HTMLElement | null>(null)

const activeIndex = ref(resolveCarouselInitialIndex(props))
const trackIndex = ref(activeIndex.value)
const animating = ref(false)
const dragging = ref(false)
const hoverPaused = ref(false)
const interactionStopped = ref(false)
const dragOffset = ref(0)
const viewportSize = ref(0)

type SlideMeta = {
  key: string
  vnode: VNode
  realIndex: number
  duplicate?: boolean
  name?: string
  label?: string | number
}

function isCarouselItem(vnode: VNode): boolean {
  const t = vnode.type as any
  const name = t?.name || t?.__name
  return name === 'YpCarouselItem' || name === 'CarouselItem'
}

function readItemProps(vnode: VNode): { name?: string; label?: string | number } {
  const p = (vnode.props || {}) as Record<string, unknown>
  return {
    name: p.name != null ? String(p.name) : undefined,
    label: (p.label as string | number | undefined) ?? undefined,
  }
}

function flatNodes(nodes?: VNode[]): VNode[] {
  if (!nodes) return []
  const out: VNode[] = []
  for (const n of nodes) {
    if (!n || n.type === Comment) continue
    if (n.type === Text && String(n.children ?? '').trim() === '') continue
    if (n.type === Fragment && Array.isArray(n.children)) {
      out.push(...flatNodes(n.children as VNode[]))
    } else {
      out.push(n)
    }
  }
  return out
}

const rawSlides = computed((): SlideMeta[] => {
  // 先读取 slots.default 函数本身，确保 slot 变化可被追踪
  const slotFn = slots.default
  const nodes = flatNodes(slotFn?.())
  return nodes.map((vnode, i) => {
    const extra = isCarouselItem(vnode) ? readItemProps(vnode) : {}
    return {
      key: `s-${i}`,
      vnode,
      realIndex: i,
      name: extra.name,
      label: extra.label,
    }
  })
})

const slideCount = computed(() => rawSlides.value.length)

const directionResolved = computed(() => resolveCarouselDirection(props))
const effectResolved = computed(() => resolveCarouselEffect(props))
const speedResolved = computed(() => resolveCarouselSpeed(props))
const loopResolved = computed(() => resolveCarouselLoop(props))
const rewindResolved = computed(() => resolveCarouselRewind(props))
const autoplayResolved = computed(() => resolveCarouselAutoplay(props))
const navResolved = computed(() => resolveCarouselNavigation(props))
/** 勿与 prop `pagination` 同名，否则模板会读到 prop 对象导致 .enabled 为 undefined */
const pagResolved = computed(() => resolveCarouselPagination(props))
const canShowPag = computed(() => {
  if (slideCount.value <= 0) return false
  return pagResolved.value.enabled
})
const pagPlacement = computed(() => pagResolved.value.placement)
const pagType = computed(() => pagResolved.value.type)
const pagSide = computed(() => pagResolved.value.placementSide)
const pagSideClass = computed(() => `yp-carousel__pagination--${pagSide.value}`)
const isBarPag = computed(
  () => pagType.value === 'dots-bar' || pagType.value === 'bars',
)
const isVertical = computed(() => directionResolved.value === 'vertical')
const isSidePag = computed(
  () => pagSide.value === 'left' || pagSide.value === 'right',
)
const isFade = computed(() => effectResolved.value === 'fade')
const isCoverflow = computed(() => effectResolved.value === 'coverflow')
const isCard = computed(() => props.type === 'card' && !isCoverflow.value)
const coverflowCfg = computed(() => resolveCarouselCoverflow(props))
/**
   * 卡片默认 slidesPerView=2；coverflow 默认 3，让左右侧卡完整落在视口内。
   */
const perView = computed(() => {
  const n = Number(props.slidesPerView)
  if (Number.isFinite(n) && n > 0) {
    if (isCoverflow.value && n <= 1) return 3
    if (isCard.value && n <= 1) return 2
    return Math.max(1, n)
  }
  if (isCoverflow.value) return 3
  if (isCard.value) return 2
  return 1
})
const perGroup = computed(() => Math.max(1, Number(props.slidesPerGroup) || 1))
const space = computed(() => Math.max(0, Number(props.spaceBetween) || 0))
const centeredResolved = computed(
  () =>
    Boolean(props.centeredSlides) || isCard.value || isCoverflow.value,
)
const touchEnabled = computed(
  () =>
    props.enabled !== false &&
    (props.allowTouchMove !== false) &&
    (props.draggable !== false) &&
    !isFade.value,
)

const pagWrapStyleInside = computed((): CSSProperties => {
  const needChip = pagType.value === 'fraction' || isBarPag.value
  const side = isSidePag.value
  return {
    gap: isBarPag.value ? '6px' : '7px',
    flexDirection: side ? 'column' : 'row',
    padding: needChip ? (side ? '10px 6px' : '6px 10px') : '0',
    background: needChip ? 'rgba(15, 23, 42, 0.42)' : 'transparent',
    backdropFilter: needChip ? 'blur(8px)' : undefined,
    boxShadow: needChip ? '0 4px 14px rgba(15, 23, 42, 0.18)' : 'none',
  }
})

const pagWrapStyleOutside = computed(
  (): CSSProperties => ({
    gap: isBarPag.value ? '6px' : '8px',
  }),
)

const fractionStyleInside: CSSProperties = {
  color: '#fff',
  fontSize: '12px',
  fontWeight: 600,
  lineHeight: '18px',
  letterSpacing: '0.04em',
  fontVariantNumeric: 'tabular-nums',
}

const fractionStyleOutside: CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  padding: '4px 10px',
  borderRadius: '999px',
  background: 'color-mix(in srgb, var(--yp-color-primary, #0052d9) 10%, #fff)',
  color: 'var(--yp-color-primary, #0052d9)',
  fontSize: '12px',
  fontWeight: 600,
  lineHeight: '18px',
  fontVariantNumeric: 'tabular-nums',
}

const progressTrackStyleInside = computed((): CSSProperties => {
  const side = isSidePag.value
  return {
    width: side ? '3px' : '120px',
    height: side ? '96px' : '3px',
    maxWidth: side ? 'none' : '120px',
    borderRadius: '999px',
    background: 'rgba(255,255,255,0.35)',
    overflow: 'hidden',
  }
})

const progressTrackStyleOutside = computed((): CSSProperties => {
  const side = isSidePag.value
  return {
    width: side ? '3px' : '100%',
    height: side ? '96px' : '3px',
    maxWidth: side ? 'none' : '240px',
    borderRadius: '999px',
    background: 'var(--yp-color-border, #d0d5dd)',
    overflow: 'hidden',
  }
})

const progressFillStyle = computed((): CSSProperties => {
  const pct = `${((activeIndex.value + 1) / Math.max(slideCount.value, 1)) * 100}%`
  const side = isSidePag.value
  return {
    display: 'block',
    width: side ? '100%' : pct,
    height: side ? pct : '100%',
    background:
      pagPlacement.value === 'inside'
        ? '#fff'
        : 'var(--yp-color-primary, #0052d9)',
    borderRadius: '999px',
    transition: side
      ? 'height 0.28s cubic-bezier(0.4, 0, 0.2, 1)'
      : 'width 0.28s cubic-bezier(0.4, 0, 0.2, 1)',
  }
})

function dotStyle(_index: number, _inside: boolean): CSSProperties {
  // 外观交给主题 CSS，避免内联盖住 active 胶囊动效
  return {
    pointerEvents: 'auto',
  }
}

/**
 * 无缝循环时在两端克隆 slide；回弹模式 / 渐隐不克隆
 */
const cloneCount = computed(() => {
  if (
    !loopResolved.value ||
    rewindResolved.value ||
    isFade.value ||
    slideCount.value <= 1
  ) {
    return 0
  }
  return Math.max(1, Math.ceil(perView.value))
})

const renderSlides = computed((): SlideMeta[] => {
  const list = rawSlides.value
  const n = cloneCount.value
  if (!n) return list
  const head = list.slice(-n).map((s, i) => ({
    ...s,
    key: `dup-h-${i}`,
    duplicate: true,
  }))
  const tail = list.slice(0, n).map((s, i) => ({
    ...s,
    key: `dup-t-${i}`,
    duplicate: true,
  }))
  return [...head, ...list, ...tail]
})

const rootClass = computed(() =>
  carouselClassName({
    direction: directionResolved.value,
    effect: effectResolved.value,
    type: props.type,
    arrowMode: navResolved.value.arrowMode,
    paginationType: pagResolved.value.type,
    paginationPlacement: pagResolved.value.placement,
    paginationSide: pagResolved.value.placementSide,
    grabCursor: props.grabCursor,
    grabbing: dragging.value,
    animating: animating.value,
    autoHeight: props.autoHeight || props.adaptiveHeight,
  }),
)

const heightCss = computed(() => resolveCarouselHeight(props.height))

/** 高度加在 body 上，outside 指示器才能露在下方 */
const bodyStyle = computed((): CSSProperties => {
  const style: CSSProperties = {}
  const h = heightCss.value
  if (h && h !== 'auto') style.height = h
  return style
})

const rootStyle = computed((): CSSProperties => {
  const style: CSSProperties = {}
  if (props.grabCursor) style.cursor = dragging.value ? 'grabbing' : 'grab'
  return style
})

function measure() {
  const el = viewportRef.value
  if (!el) return
  viewportSize.value = isVertical.value ? el.clientHeight : el.clientWidth
}

function slideSize(): number {
  const spv = perView.value
  const gap = space.value
  let size = viewportSize.value || 0
  if (size <= 0) return 0
  // coverflow：缩小舞台宽度，给 rotateY 后的侧卡留出边距，避免被 overflow 裁切
  if (isCoverflow.value) size *= 0.72
  return (size - gap * (spv - 1)) / spv
}

function baseTranslateForTrackIndex(ti: number): number {
  const size = slideSize()
  const gap = space.value
  let tx = -(ti * (size + gap))
  if (centeredResolved.value && perView.value < slideCount.value) {
    const centerPad = (viewportSize.value - size) / 2
    tx += centerPad
  }
  return tx
}

const trackStyle = computed((): CSSProperties => {
  const axis = isVertical.value ? 'Y' : 'X'
  if (isFade.value) {
    return {
      transition: animating.value
        ? `opacity ${speedResolved.value}ms ease`
        : 'none',
    }
  }
  // 始终叠加 dragOffset，由 JS 补间驱动，保证卡片缩放与位移连续
  const base = baseTranslateForTrackIndex(trackIndex.value)
  const dist = base + dragOffset.value
  return {
    display: 'flex',
    flexDirection: isVertical.value ? 'column' : 'row',
    gap: space.value ? `${space.value}px` : undefined,
    transform: `translate3d(${axis === 'X' ? dist : 0}px, ${axis === 'Y' ? dist : 0}px, 0)`,
    transition: 'none',
    willChange: 'transform',
    transformStyle: isCoverflow.value ? 'preserve-3d' : undefined,
  }
})

function slideClass(slide: SlideMeta) {
  const i = slide.realIndex
  const len = slideCount.value
  return carouselSlideClassName({
    active: i === activeIndex.value,
    prev: len > 0 && i === clampCarouselIndex(activeIndex.value - 1, len, true),
    next: len > 0 && i === clampCarouselIndex(activeIndex.value + 1, len, true),
    duplicate: slide.duplicate,
  })
}

function slideStyle(slide: SlideMeta, renderIndex: number): CSSProperties {
  const size = slideSize()
  const style: CSSProperties = {}
  if (!isFade.value) {
    if (size > 0) {
      if (isVertical.value) {
        style.height = `${size}px`
        style.flex = `0 0 ${size}px`
      } else {
        style.width = `${size}px`
        style.flex = `0 0 ${size}px`
      }
    } else {
      const pct = `${100 / perView.value}%`
      if (isVertical.value) {
        style.flex = `0 0 ${pct}`
        style.height = pct
      } else {
        style.flex = `0 0 ${pct}`
        style.width = pct
        style.minWidth = pct
      }
    }
  }
  if (isFade.value) {
    style.opacity = slide.realIndex === activeIndex.value ? 1 : 0
    style.pointerEvents = slide.realIndex === activeIndex.value ? 'auto' : 'none'
    style.transition = animating.value
      ? `opacity ${speedResolved.value}ms ease`
      : 'none'
    style.position = 'absolute'
    style.inset = '0'
    style.width = '100%'
    style.height = '100%'
  }
  /**
   * 卡片模式：只做缩放 + 位移叠压（对齐 EP），不用透明度，
   * 避免拖拽开始变半透明、松手又突然不透明。
   */
  if (isCard.value && !isFade.value) {
    const cardScaleVal = Number(props.cardScale) || 0.83
    const step = size + space.value
    const center =
      step > 0 ? trackIndex.value - dragOffset.value / step : trackIndex.value
    const d = renderIndex - center
    const ad = Math.abs(d)
    const axis = isVertical.value ? 'Y' : 'X'
    let scale = cardScaleVal
    let shift = 0
    let z = 0
    if (ad < 0.001) {
      scale = 1
      z = 4
    } else if (ad <= 1) {
      scale = 1 - ad * (1 - cardScaleVal)
      shift = size > 0 ? -Math.sign(d) * ad * size * 0.5 : 0
      z = Math.round(4 - ad * 2)
    } else if (size > 0) {
      shift = -Math.sign(d) * size * 0.5
      scale = cardScaleVal
      z = 0
    }
    style.transform = shift
      ? `translate${axis}(${shift}px) scale(${scale})`
      : `scale(${scale})`
    style.transformOrigin = 'center center'
    style.transition = 'none'
    style.opacity = 1
    style.cursor = 'pointer'
    style.zIndex = z
    style.position = 'relative'
  }
  /** coverflow：perspective 下的 rotateY/Z + scale（对齐 Swiper） */
  if (isCoverflow.value && !isFade.value) {
    const step = size + space.value
    const center =
      step > 0 ? trackIndex.value - dragOffset.value / step : trackIndex.value
    const d = renderIndex - center
    const cf = carouselCoverflowSlideStyle(
      d,
      coverflowCfg.value,
      isVertical.value,
    )
    style.transform = cf.transform
    style.transformOrigin = 'center center'
    style.transition = 'none'
    style.opacity = 1
    style.cursor = 'pointer'
    style.zIndex = cf.zIndex
    style.position = 'relative'
  }
  return style
}

function syncTrackToActive(immediate = false) {
  cancelMotionTween()
  trackIndex.value = activeIndex.value + cloneCount.value
  dragOffset.value = 0
  if (immediate) animating.value = false
}

function emitIndexChange(next: number, source: CarouselChangeSource) {
  const prev = activeIndex.value
  if (next === prev) return false
  emit('beforeChange', prev, next)
  activeIndex.value = next
  emit('update:modelValue', next)
  emit('update:current', next)
  emit('change', next, prev)
  emit('afterChange', next)
  emit('slideChange', next)
  void source
  return true
}

/** 轨道步进（含 gap） */
function trackStep(): number {
  return slideSize() + space.value
}

let motionRaf = 0
function cancelMotionTween() {
  if (motionRaf) {
    cancelAnimationFrame(motionRaf)
    motionRaf = 0
  }
}

function snapLoopTrackIfNeeded() {
  const n = cloneCount.value
  if (!n) return
  const total = slideCount.value
  const ti = trackIndex.value
  if (ti < n) trackIndex.value = ti + total
  else if (ti >= n + total) trackIndex.value = ti - total
}

/** easeOutCubic 补间 dragOffset → 0，卡片缩放与位移同步 */
function animateOffsetToZero(duration = speedResolved.value) {
  cancelMotionTween()
  const from = dragOffset.value
  if (Math.abs(from) < 0.5) {
    dragOffset.value = 0
    animating.value = false
    snapLoopTrackIfNeeded()
    emit('transitionEnd')
    scheduleAutoplay()
    return
  }
  animating.value = true
  emit('transitionStart')
  const start = performance.now()
  const dur = Math.max(160, duration)
  const tick = (now: number) => {
    const t = Math.min(1, (now - start) / dur)
    const eased = 1 - (1 - t) ** 3
    dragOffset.value = from * (1 - eased)
    if (t < 1) {
      motionRaf = requestAnimationFrame(tick)
    } else {
      dragOffset.value = 0
      motionRaf = 0
      animating.value = false
      snapLoopTrackIfNeeded()
      emit('transitionEnd')
      scheduleAutoplay()
    }
  }
  motionRaf = requestAnimationFrame(tick)
}

/** 改 trackIndex 并保持画面连续，再补间归位 */
function moveTrackTo(targetTrack: number, animate: boolean) {
  const step = trackStep()
  const fromTrack = trackIndex.value
  const oldOffset = dragOffset.value
  if (!animate || step <= 0 || fromTrack === targetTrack) {
    cancelMotionTween()
    trackIndex.value = targetTrack
    dragOffset.value = 0
    animating.value = false
    snapLoopTrackIfNeeded()
    return
  }
  trackIndex.value = targetTrack
  dragOffset.value = oldOffset + (targetTrack - fromTrack) * step
  animateOffsetToZero()
}

function goTo(index: number, source: CarouselChangeSource = 'api', animate = true) {
  if (props.enabled === false) return
  const len = slideCount.value
  if (len <= 0) return
  const n = cloneCount.value
  const prevIdx = activeIndex.value
  const nextIdx = clampCarouselIndex(index, len, loopResolved.value)
  if (nextIdx === prevIdx && !dragging.value && Math.abs(dragOffset.value) < 0.5) {
    return
  }

  emitIndexChange(nextIdx, source)

  if (isFade.value) {
    if (animate) {
      animating.value = true
      emit('transitionStart')
      window.setTimeout(() => {
        animating.value = false
        emit('transitionEnd')
        scheduleAutoplay()
      }, speedResolved.value)
    }
    return
  }

  let trackTarget = nextIdx + n
  if (n > 0 && animate && !rewindResolved.value) {
    const forwardWrap = prevIdx === len - 1 && nextIdx === 0
    const backwardWrap = prevIdx === 0 && nextIdx === len - 1
    if (forwardWrap) trackTarget = n + len
    else if (backwardWrap) trackTarget = n - 1
  }

  if (animate) moveTrackTo(trackTarget, true)
  else syncTrackToActive(true)
}

function next(source: CarouselChangeSource = 'api') {
  const step = perGroup.value
  const len = slideCount.value
  if (len <= 0) return
  if (!loopResolved.value && activeIndex.value >= len - 1) return

  if (loopResolved.value && cloneCount.value > 0 && !isFade.value) {
    const prevIdx = activeIndex.value
    const nextIdx = (prevIdx + step) % len
    emitIndexChange(nextIdx, source)
    moveTrackTo(trackIndex.value + step, true)
    return
  }

  goTo(activeIndex.value + step, source)
}

function prev(source: CarouselChangeSource = 'api') {
  const step = perGroup.value
  const len = slideCount.value
  if (len <= 0) return
  if (!loopResolved.value && activeIndex.value <= 0) return

  if (loopResolved.value && cloneCount.value > 0 && !isFade.value) {
    const prevIdx = activeIndex.value
    const nextIdx = (prevIdx - step + len) % len
    emitIndexChange(nextIdx, source)
    moveTrackTo(trackIndex.value - step, true)
    return
  }

  goTo(activeIndex.value - step, source)
}

function setActiveItem(nameOrIndex: string | number) {
  if (typeof nameOrIndex === 'number') {
    goTo(nameOrIndex, 'api')
    return
  }
  const idx = rawSlides.value.findIndex((s) => s.name === nameOrIndex)
  if (idx >= 0) goTo(idx, 'api')
}

function onTransitionEnd(e: TransitionEvent) {
  // 滑动模式改由 JS 补间结束时 snap；此处仅兜底 fade / 外部样式
  if (e.target !== trackRef.value) return
  if (e.propertyName && e.propertyName !== 'transform') return
  if (!isFade.value) return
  animating.value = false
  emit('transitionEnd')
}

function onDotClick(i: number) {
  if (!pagResolved.value.clickable && props.trigger !== 'click') return
  if (props.trigger === 'click' || pagResolved.value.clickable) {
    goTo(i, 'click')
    if (autoplayResolved.value.disableOnInteraction) interactionStopped.value = true
  }
}

function onDotHover(i: number) {
  if (props.trigger !== 'hover') return
  goTo(i, 'hover')
}

function onSlideClick(slide: SlideMeta) {
  if (!isCard.value && !isCoverflow.value) return
  if (slide.realIndex !== activeIndex.value) {
    goTo(slide.realIndex, 'click')
  }
}

/* ---------- autoplay ---------- */
let timer: ReturnType<typeof setTimeout> | undefined

function clearTimer() {
  if (timer != null) {
    clearTimeout(timer)
    timer = undefined
  }
}

function scheduleAutoplay() {
  clearTimer()
  const ap = autoplayResolved.value
  if (!ap.enabled || hoverPaused.value || interactionStopped.value) return
  // 拖拽过程中不自动切页
  if (dragging.value) return
  if (slideCount.value <= 1) return
  if (ap.stopOnLastSlide && !loopResolved.value && activeIndex.value >= slideCount.value - 1) {
    return
  }
  timer = setTimeout(() => {
    if (dragging.value) return
    if (ap.reverseDirection) prev('autoplay')
    else next('autoplay')
    scheduleAutoplay()
  }, ap.delay)
}

function onMouseEnter() {
  if (autoplayResolved.value.pauseOnMouseEnter) hoverPaused.value = true
  clearTimer()
}

function onMouseLeave() {
  hoverPaused.value = false
  scheduleAutoplay()
}

/* ---------- pointer drag ---------- */
let pointerId: number | null = null
let startPos = 0
let startOffset = 0
let dragBaseOffset = 0

function onPointerDown(e: PointerEvent) {
  if (!touchEnabled.value || e.button !== 0) return
  if ((e.target as HTMLElement)?.closest?.('button, a, input, textarea, select, label')) {
    return
  }
  measure()
  cancelMotionTween()
  clearTimer()
  dragging.value = true
  animating.value = false
  pointerId = e.pointerId
  startPos = isVertical.value ? e.clientY : e.clientX
  dragBaseOffset = dragOffset.value
  startOffset = dragBaseOffset
  viewportRef.value?.setPointerCapture?.(e.pointerId)
  window.addEventListener('pointermove', onPointerMove)
  window.addEventListener('pointerup', onPointerUp)
  window.addEventListener('pointercancel', onPointerUp)
}

function onPointerMove(e: PointerEvent) {
  if (!dragging.value || (pointerId != null && e.pointerId !== pointerId)) return
  const pos = isVertical.value ? e.clientY : e.clientX
  const delta = (pos - startPos) * (props.touchRatio ?? 1)
  const atStart = activeIndex.value <= 0 && !loopResolved.value
  const atEnd = activeIndex.value >= slideCount.value - 1 && !loopResolved.value
  let resisted = delta
  if ((atStart && delta > 0) || (atEnd && delta < 0)) {
    resisted = delta * (props.resistanceRatio ?? 0.85)
  }
  const next = dragBaseOffset + resisted
  dragOffset.value = next
  startOffset = next
}

function onPointerUp(e: PointerEvent) {
  if (pointerId != null && e.pointerId !== pointerId) return
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('pointerup', onPointerUp)
  window.removeEventListener('pointercancel', onPointerUp)
  pointerId = null
  const gestureDelta = startOffset - dragBaseOffset
  const thr = props.threshold ?? 10
  const size = slideSize() || 1
  dragging.value = false
  if (Math.abs(gestureDelta) < thr) {
    // 回弹到当前页
    animateOffsetToZero()
    return
  }
  const steps =
    Math.max(1, Math.round(Math.abs(gestureDelta) / size)) * perGroup.value
  if (autoplayResolved.value.disableOnInteraction) {
    interactionStopped.value = true
  }
  const targetActive =
    gestureDelta < 0
      ? activeIndex.value + steps
      : activeIndex.value - steps
  // goTo / moveTrackTo 会接上当前 dragOffset 并补间归位
  goTo(targetActive, 'touch')
}

/* ---------- keyboard / wheel ---------- */
function onKeydown(e: KeyboardEvent) {
  if (!props.keyboard || props.enabled === false) return
  if (isVertical.value) {
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      prev('keyboard')
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      next('keyboard')
    }
  } else {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      prev('keyboard')
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      next('keyboard')
    }
  }
}

let wheelLock = false
function onWheel(e: WheelEvent) {
  if (!props.mousewheel || props.enabled === false) return
  if (wheelLock) return
  const delta = isVertical.value ? e.deltaY : e.deltaX || e.deltaY
  if (Math.abs(delta) < 4) return
  wheelLock = true
  if (delta > 0) next('mousewheel')
  else prev('mousewheel')
  window.setTimeout(() => {
    wheelLock = false
  }, speedResolved.value + 50)
}

watch(
  () => [props.modelValue, props.current] as const,
  ([mv, cur]) => {
    const v = mv ?? cur
    if (typeof v === 'number' && v !== activeIndex.value) {
      goTo(v, 'api')
    }
  },
)

watch(
  () => [
    autoplayResolved.value.enabled,
    autoplayResolved.value.delay,
    slideCount.value,
    activeIndex.value,
    hoverPaused.value,
    interactionStopped.value,
    dragging.value,
  ],
  () => scheduleAutoplay(),
)

watch(directionResolved, () => nextTick(measure))

onMounted(() => {
  measure()
  syncTrackToActive(true)
  scheduleAutoplay()
  if (typeof ResizeObserver !== 'undefined' && viewportRef.value) {
    const ro = new ResizeObserver(() => measure())
    ro.observe(viewportRef.value)
    ;(viewportRef.value as any).__ypRo = ro
  }
})

onBeforeUnmount(() => {
  clearTimer()
  cancelMotionTween()
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('pointerup', onPointerUp)
  window.removeEventListener('pointercancel', onPointerUp)
  const el = viewportRef.value as any
  el?.__ypRo?.disconnect?.()
})

defineExpose({
  activeIndex,
  prev: () => prev('api'),
  next: () => next('api'),
  slideTo: (i: number, animate = true) => goTo(i, 'api', animate),
  slideNext: () => next('api'),
  slidePrev: () => prev('api'),
  setActiveItem,
  goTo: (i: number, animate = true) => goTo(i, 'api', animate),
})
</script>

<!-- 组件内兜底：尺寸交给内联 style，避免 !important 压扁条状指示器 -->
<style>
.yp-carousel__body {
  position: relative;
  overflow: hidden;
  width: 100%;
}
.yp-carousel__pagination,
.yp-carousel__dots {
  display: flex !important;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  box-sizing: border-box;
  pointer-events: none;
  visibility: visible !important;
  opacity: 1 !important;
}
.yp-carousel__pagination > *,
.yp-carousel__dots > * {
  pointer-events: auto;
}
.yp-carousel__pagination--outside {
  position: relative !important;
}
.yp-carousel__dot {
  display: inline-block !important;
  margin: 0;
  padding: 0;
  border: none;
  cursor: pointer;
  appearance: none;
  -webkit-appearance: none;
  visibility: visible !important;
  opacity: 1 !important;
  flex-shrink: 0;
}
.yp-carousel__fraction {
  display: inline-flex !important;
  align-items: center;
  visibility: visible !important;
  opacity: 1 !important;
}
.yp-carousel__progress {
  position: relative;
  display: block !important;
  overflow: hidden;
  visibility: visible !important;
  opacity: 1 !important;
}
.yp-carousel__progress-fill {
  display: block !important;
  height: 100%;
}
</style>
