<template>
  <Teleport to="body">
    <div
      v-if="mergedOpen"
      :class="rootClass"
      :style="{ zIndex }"
      role="dialog"
      aria-modal="true"
    >
      <div
        v-if="maskEnabled"
        class="yp-tour__mask"
        :style="maskLayerStyle"
        @click="onMaskClick"
      />
      <!-- 高亮热区：仅用于拦截/放行点击，不负责画遮罩 -->
      <div
        v-if="maskEnabled && spotlight && !targetClickable"
        class="yp-tour__spotlight"
        :style="spotlightHitStyle"
        @click.stop="onSpotlightClick"
      />

      <div
        ref="panelRef"
        class="yp-tour__panel"
        :class="[
          `yp-tour__panel--${tourType}`,
          showArrow && placementMode !== 'center' && 'yp-tour__panel--arrow',
        ]"
        :style="panelStyle"
      >
        <button
          v-if="showClose !== false"
          type="button"
          class="yp-tour__close"
          aria-label="close"
          @click="close"
        >
          {{ typeof closeIcon === 'string' ? closeIcon : '×' }}
        </button>

        <div v-if="activeStep?.cover" class="yp-tour__cover">
          <img :src="activeStep.cover" alt="" />
        </div>

        <div v-if="activeStep?.title" class="yp-tour__title">
          {{ activeStep.title }}
        </div>
        <div v-if="stepDescription" class="yp-tour__description">
          {{ stepDescription }}
        </div>

        <div class="yp-tour__footer">
          <div v-if="!hideCounter" class="yp-tour__indicators">
            <slot
              name="indicators"
              :current="cur"
              :total="total"
            >
              <span
                v-for="i in total"
                :key="i"
                class="yp-tour__dot"
                :class="{ 'yp-tour__dot--active': i - 1 === cur }"
              />
              <span class="yp-tour__counter">{{ cur + 1 }} / {{ total }}</span>
            </slot>
          </div>

          <div class="yp-tour__actions">
            <button
              v-if="!hideSkip && cur < total - 1"
              type="button"
              class="yp-tour__btn yp-tour__btn--skip"
              @click="skip"
            >
              {{ skipLabel }}
            </button>
            <button
              v-if="!hidePrev && cur > 0"
              type="button"
              class="yp-tour__btn yp-tour__btn--prev"
              :disabled="mergedPrevProps?.disabled"
              @click="prev"
            >
              {{ prevLabel }}
            </button>
            <button
              v-if="cur < total - 1"
              type="button"
              class="yp-tour__btn yp-tour__btn--next"
              :disabled="mergedNextProps?.disabled"
              @click="next"
            >
              {{ nextLabel }}
            </button>
            <button
              v-else
              type="button"
              class="yp-tour__btn yp-tour__btn--finish"
              :disabled="mergedFinishProps?.disabled"
              @click="finish"
            >
              {{ finishLabel }}
            </button>
          </div>
        </div>

        <span
          v-if="showArrow && placementMode !== 'center'"
          class="yp-tour__arrow"
          :class="arrowClass"
        />
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import {
  computed,
  nextTick,
  onBeforeUnmount,
  ref,
  watch,
  type CSSProperties,
} from 'vue'
import {
  clampTourCurrent,
  computeTourMaskClipPath,
  computeTourPanelPosition,
  getTourTargetRect,
  resolveTourArrow,
  resolveTourGap,
  resolveTourMask,
  resolveTourMaskColor,
  resolveTourMode,
  resolveTourOpen,
  resolveTourPlacement,
  resolveTourStepDescription,
  resolveTourTargetClickable,
  resolveTourTargetEl,
  resolveTourType,
  tourArrowPlacementClass,
  tourClassName,
  type TourButtonProps,
  type TourGap,
  type TourMode,
  type TourPlacement,
  type TourStepBase,
  type TourType,
} from 'yp-shared'

defineOptions({ name: 'YpTour' })

const props = withDefaults(
  defineProps<{
    steps?: TourStepBase[]
    open?: boolean
    modelValue?: boolean
    visible?: boolean
    current?: number
    defaultCurrent?: number
    mask?: boolean | { color?: string }
    showOverlay?: boolean
    arrow?: boolean
    showArrow?: boolean
    placement?: TourPlacement
    type?: TourType
    mode?: TourMode
    zIndex?: number
    gap?: number | TourGap
    highlightPadding?: number
    scrollIntoViewOptions?: boolean | ScrollIntoViewOptions
    showClose?: boolean
    closeIcon?: boolean | string
    closeOnPressEscape?: boolean
    keyboard?: boolean
    targetAreaClickable?: boolean
    disabledInteraction?: boolean
    hidePrev?: boolean
    hideSkip?: boolean
    hideCounter?: boolean
    nextButtonProps?: TourButtonProps
    prevButtonProps?: TourButtonProps
    skipButtonProps?: TourButtonProps
    finishButtonProps?: TourButtonProps
  }>(),
  {
    steps: () => [],
    open: undefined,
    defaultCurrent: 0,
    mask: true,
    // 避免 Boolean prop 未传入时被推导为 false，从而误关遮罩
    showOverlay: undefined,
    arrow: true,
    showClose: true,
    closeOnPressEscape: true,
    keyboard: true,
    targetAreaClickable: true,
    hidePrev: false,
    hideSkip: false,
    hideCounter: false,
    zIndex: 1001,
    mode: 'popup',
    type: 'default',
  },
)

const emit = defineEmits<{
  'update:open': [open: boolean]
  'update:modelValue': [open: boolean]
  'update:visible': [open: boolean]
  'update:current': [current: number]
  change: [current: number]
  close: [current: number]
  finish: [payload: { current: number; total: number }]
  skip: [payload: { current: number; total: number }]
  nextStepClick: [payload: { current: number; next: number; total: number }]
  prevStepClick: [payload: { current: number; prev: number; total: number }]
}>()

const panelRef = ref<HTMLElement | null>(null)
const panelSize = ref({ width: 280, height: 140 })
const spotlight = ref<ReturnType<typeof getTourTargetRect>>(null)
const panelPos = ref({ top: 80, left: 80 })

const total = computed(() => props.steps?.length ?? 0)
const uncontrolledCurrent = ref(props.defaultCurrent ?? 0)
const currentControlled = computed(() => props.current !== undefined)
const cur = computed(() =>
  clampTourCurrent(
    currentControlled.value ? (props.current as number) : uncontrolledCurrent.value,
    total.value,
  ),
)

const mergedOpen = computed(() => resolveTourOpen(props))
const activeStep = computed(() => props.steps?.[cur.value])
const stepDescription = computed(() =>
  resolveTourStepDescription(activeStep.value),
)
const tourType = computed(() => resolveTourType(props, activeStep.value))
const tourMode = computed(() => resolveTourMode(props, activeStep.value))
const maskEnabled = computed(() => resolveTourMask(props, activeStep.value))
const maskColor = computed(() => resolveTourMaskColor(props, activeStep.value))
const showArrow = computed(() => resolveTourArrow(props, activeStep.value))
const gap = computed(() => resolveTourGap(props, activeStep.value))
const targetClickable = computed(() => resolveTourTargetClickable(props))

const rootClass = computed(() =>
  tourClassName({
    type: tourType.value,
    mode: tourMode.value,
    open: mergedOpen.value,
  }),
)

const placementMode = computed(() => {
  if (tourMode.value === 'dialog') return 'center' as TourPlacement
  const el = resolveTourTargetEl(activeStep.value)
  return resolveTourPlacement(props, activeStep.value, !!el)
})

const arrowClass = computed(() =>
  tourArrowPlacementClass(placementMode.value),
)

const maskLayerStyle = computed(() => {
  const style: CSSProperties = {
    background: maskColor.value,
  }
  const clip = computeTourMaskClipPath(spotlight.value, gap.value.radius)
  if (clip) style.clipPath = clip
  return style
})

const spotlightHitStyle = computed(() => {
  const s = spotlight.value
  if (!s) return {}
  return {
    top: `${s.top}px`,
    left: `${s.left}px`,
    width: `${s.width}px`,
    height: `${s.height}px`,
    borderRadius: `${gap.value.radius}px`,
  } as CSSProperties
})

const panelStyle = computed(
  () =>
    ({
      top: `${panelPos.value.top}px`,
      left: `${panelPos.value.left}px`,
      zIndex: (props.zIndex ?? 1001) + 1,
    }) as CSSProperties,
)

const mergedNextProps = computed(
  () => activeStep.value?.nextButtonProps ?? props.nextButtonProps,
)
const mergedPrevProps = computed(
  () => activeStep.value?.prevButtonProps ?? props.prevButtonProps,
)
const mergedSkipProps = computed(
  () => activeStep.value?.skipButtonProps ?? props.skipButtonProps,
)
const mergedFinishProps = computed(
  () => activeStep.value?.finishButtonProps ?? props.finishButtonProps,
)

const nextLabel = computed(() => mergedNextProps.value?.children ?? '下一步')
const prevLabel = computed(() => mergedPrevProps.value?.children ?? '上一步')
const skipLabel = computed(() => mergedSkipProps.value?.children ?? '跳过')
const finishLabel = computed(() => mergedFinishProps.value?.children ?? '完成')

function setOpen(next: boolean) {
  emit('update:open', next)
  emit('update:modelValue', next)
  emit('update:visible', next)
}

function setCurrent(next: number) {
  const clamped = clampTourCurrent(next, total.value)
  if (!currentControlled.value) uncontrolledCurrent.value = clamped
  emit('update:current', clamped)
  emit('change', clamped)
}

function measureAndPlace() {
  const step = activeStep.value
  const el =
    tourMode.value === 'dialog' ? null : resolveTourTargetEl(step)
  const rect = getTourTargetRect(el, gap.value)
  // 有遮罩时记录镂空区域；无目标则全屏遮罩（spotlight 为空）
  spotlight.value = maskEnabled.value ? rect : null

  if (el && props.scrollIntoViewOptions !== false) {
    const opts =
      typeof props.scrollIntoViewOptions === 'object'
        ? props.scrollIntoViewOptions
        : { block: 'nearest' as const, inline: 'nearest' as const }
    el.scrollIntoView(opts)
  }

  nextTick(() => {
    const panel = panelRef.value
    if (panel) {
      panelSize.value = {
        width: panel.offsetWidth,
        height: panel.offsetHeight,
      }
    }
    const place = computeTourPanelPosition(
      placementMode.value,
      rect,
      panelSize.value,
    )
    panelPos.value = { top: place.top, left: place.left }
  })
}

function next() {
  const nextIndex = cur.value + 1
  emit('nextStepClick', {
    current: cur.value,
    next: nextIndex,
    total: total.value,
  })
  setCurrent(nextIndex)
}

function prev() {
  const prevIndex = cur.value - 1
  emit('prevStepClick', {
    current: cur.value,
    prev: prevIndex,
    total: total.value,
  })
  setCurrent(prevIndex)
}

function finish() {
  emit('finish', { current: cur.value, total: total.value })
  setOpen(false)
}

function skip() {
  emit('skip', { current: cur.value, total: total.value })
  setOpen(false)
}

function close() {
  emit('close', cur.value)
  setOpen(false)
}

function onMaskClick() {
  // 点击遮罩不关闭（与 Ant 一致）；仅关闭按钮 / ESC / 完成
}

function onSpotlightClick(e: MouseEvent) {
  if (!targetClickable.value) {
    e.preventDefault()
    e.stopPropagation()
  }
}

function onKeydown(e: KeyboardEvent) {
  if (!mergedOpen.value) return
  if (
    (props.closeOnPressEscape !== false || props.keyboard !== false) &&
    e.key === 'Escape'
  ) {
    close()
    return
  }
  if (props.keyboard === false) return
  if (e.key === 'ArrowRight' || e.key === 'Enter') {
    if (cur.value < total.value - 1) next()
    else finish()
  } else if (e.key === 'ArrowLeft') {
    if (cur.value > 0) prev()
  }
}

watch(
  () => [mergedOpen.value, cur.value, props.steps, props.placement, props.mode] as const,
  () => {
    if (mergedOpen.value) {
      nextTick(measureAndPlace)
    }
  },
  { immediate: true, deep: true },
)

watch(
  () => props.current,
  (v) => {
    if (v !== undefined) uncontrolledCurrent.value = v
  },
)

watch(mergedOpen, (open) => {
  if (typeof window === 'undefined') return
  if (open) {
    window.addEventListener('keydown', onKeydown)
    window.addEventListener('resize', measureAndPlace)
    window.addEventListener('scroll', measureAndPlace, true)
  } else {
    window.removeEventListener('keydown', onKeydown)
    window.removeEventListener('resize', measureAndPlace)
    window.removeEventListener('scroll', measureAndPlace, true)
  }
})

onBeforeUnmount(() => {
  if (typeof window === 'undefined') return
  window.removeEventListener('keydown', onKeydown)
  window.removeEventListener('resize', measureAndPlace)
  window.removeEventListener('scroll', measureAndPlace, true)
})

defineExpose({
  next,
  prev,
  finish,
  close,
  skip,
})
</script>
