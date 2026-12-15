<template>
  <div
    ref="containerRef"
    :class="rootClass"
    :style="rootStyle"
    @mouseenter="onMouseEnter"
    @mouseleave="onMouseLeave"
    @mousedown="onPointerDown"
    @mouseup="onPointerUp"
    @mouseleave.capture="onPointerUp"
  >
    <div
      class="yp-marquee__track"
      :style="trackStyle"
      @animationiteration="onAnimationIteration"
      @animationend="onAnimationEnd"
    >
      <div class="yp-marquee__group">
        <div
          v-for="i in repeatCount"
          :key="`a-${i}`"
          :ref="i === 1 ? setContentRef : undefined"
          class="yp-marquee__item"
        >
          <slot />
        </div>
      </div>
      <div class="yp-marquee__group" aria-hidden="true">
        <div
          v-for="i in repeatCount"
          :key="`b-${i}`"
          class="yp-marquee__item"
        >
          <slot />
        </div>
      </div>
    </div>
    <template v-if="gradientEnabled">
      <div class="yp-marquee__gradient yp-marquee__gradient--start" />
      <div class="yp-marquee__gradient yp-marquee__gradient--end" />
    </template>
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
  computeMarqueeDuration,
  computeMarqueeRepeatCount,
  marqueeClassName,
  marqueeCssVars,
  resolveMarqueeAnimationDirection,
  resolveMarqueeAutoFill,
  resolveMarqueeDelay,
  resolveMarqueeDirection,
  resolveMarqueeGradient,
  resolveMarqueeGradientColor,
  resolveMarqueeGradientWidth,
  resolveMarqueeLoop,
  resolveMarqueePauseOnClick,
  resolveMarqueePauseOnHover,
  resolveMarqueePlay,
  resolveMarqueeSpeed,
  type MarqueeDirection,
} from 'yp-shared'

defineOptions({ name: 'YpMarquee' })

const props = withDefaults(
  defineProps<{
    speed?: number
    autoFill?: boolean
    play?: boolean
    pauseOnHover?: boolean
    pauseOnClick?: boolean
    direction?: MarqueeDirection
    delay?: number
    loop?: number
    gradient?: boolean
    gradientColor?: string
    gradientWidth?: number | string
  }>(),
  {
    speed: 48,
    autoFill: false,
    play: true,
    pauseOnHover: true,
    pauseOnClick: false,
    direction: 'left',
    delay: 0,
    loop: 0,
    gradient: false,
    gradientColor: undefined,
    gradientWidth: undefined,
  },
)

const emit = defineEmits<{
  'update:play': [play: boolean]
  cycleComplete: []
  finish: []
}>()

const containerRef = ref<HTMLElement | null>(null)
const contentEl = ref<HTMLElement | null>(null)
const contentSize = ref(0)
const containerSize = ref(0)
const hoverPaused = ref(false)
const clickPaused = ref(false)
const playOverride = ref<boolean | null>(null)

function setContentRef(el: Element | null) {
  contentEl.value = (el as HTMLElement) || null
}

const direction = computed(() => resolveMarqueeDirection(props))
const vertical = computed(
  () => direction.value === 'up' || direction.value === 'down',
)
const autoFill = computed(() => resolveMarqueeAutoFill(props))
const speed = computed(() => resolveMarqueeSpeed(props))
const delay = computed(() => resolveMarqueeDelay(props))
const loopLimit = computed(() => resolveMarqueeLoop(props))
const gradientEnabled = computed(() => resolveMarqueeGradient(props))
const pauseOnHover = computed(() => resolveMarqueePauseOnHover(props))
const pauseOnClick = computed(() => resolveMarqueePauseOnClick(props))

const repeatCount = computed(() =>
  computeMarqueeRepeatCount(
    contentSize.value,
    containerSize.value,
    autoFill.value,
  ),
)

const groupSize = computed(() =>
  Math.max(contentSize.value, 0) * repeatCount.value,
)

const duration = computed(() =>
  computeMarqueeDuration(groupSize.value, speed.value),
)

const playing = computed(() => {
  const base =
    playOverride.value != null
      ? playOverride.value
      : resolveMarqueePlay(props)
  if (!base) return false
  if (hoverPaused.value || clickPaused.value) return false
  return true
})

const rootClass = computed(() =>
  marqueeClassName({
    direction: direction.value,
    vertical: vertical.value,
    pauseOnHover: pauseOnHover.value,
    pauseOnClick: pauseOnClick.value,
    playing: playing.value,
    gradient: gradientEnabled.value,
  }),
)

const rootStyle = computed(() => {
  const vars = marqueeCssVars({
    duration: duration.value,
    delay: delay.value,
    iteration: loopLimit.value,
    animationDirection: resolveMarqueeAnimationDirection(direction.value),
    playing: playing.value,
    gradientColor: resolveMarqueeGradientColor(props),
    gradientWidth: resolveMarqueeGradientWidth(props),
  })
  return vars as CSSProperties
})

const trackStyle = computed(() => {
  // 尺寸未测到时先不播，避免闪跳
  if (duration.value <= 0) {
    return { animationPlayState: 'paused' } as CSSProperties
  }
  return {} as CSSProperties
})

function measure() {
  const container = containerRef.value
  const content = contentEl.value
  if (!container || !content) return
  if (vertical.value) {
    containerSize.value = container.clientHeight
    contentSize.value = content.offsetHeight
  } else {
    containerSize.value = container.clientWidth
    contentSize.value = content.offsetWidth
  }
}

let resizeObserver: ResizeObserver | null = null

function bindObserver() {
  resizeObserver?.disconnect()
  resizeObserver = null
  if (typeof ResizeObserver === 'undefined') return
  const targets = [containerRef.value, contentEl.value].filter(
    Boolean,
  ) as HTMLElement[]
  if (!targets.length) return
  resizeObserver = new ResizeObserver(() => measure())
  targets.forEach((el) => resizeObserver!.observe(el))
}

function onMouseEnter() {
  if (pauseOnHover.value) hoverPaused.value = true
}

function onMouseLeave() {
  hoverPaused.value = false
}

function onPointerDown() {
  if (pauseOnClick.value) clickPaused.value = true
}

function onPointerUp() {
  clickPaused.value = false
}

function onAnimationIteration() {
  emit('cycleComplete')
}

function onAnimationEnd() {
  emit('finish')
}

function play() {
  hoverPaused.value = false
  clickPaused.value = false
  playOverride.value = true
  emit('update:play', true)
}

function pause() {
  playOverride.value = false
  emit('update:play', false)
}

function resume() {
  play()
}

watch(
  () => props.play,
  () => {
    playOverride.value = null
  },
)

onMounted(() => {
  nextTick(() => {
    measure()
    bindObserver()
  })
})

watch(
  () => [
    props.direction,
    props.autoFill,
    props.speed,
    repeatCount.value,
  ],
  () => {
    nextTick(() => {
      measure()
      bindObserver()
    })
  },
)

onBeforeUnmount(() => {
  resizeObserver?.disconnect()
  resizeObserver = null
})

defineExpose({
  play,
  pause,
  resume,
  measure,
})
</script>
