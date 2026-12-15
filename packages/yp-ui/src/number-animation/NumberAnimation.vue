<template>
  <span :class="rootClass">{{ display }}</span>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import {
  formatNumberAnimationValue,
  interpolateNumberValue,
  numberAnimationClassName,
  resolveNumberAnimationActive,
  resolveNumberAnimationDecimal,
  resolveNumberAnimationDuration,
  resolveNumberAnimationFrom,
  resolveNumberAnimationPrecision,
  resolveNumberAnimationProgress,
  resolveNumberAnimationSeparator,
  resolveNumberAnimationShowSeparator,
  resolveNumberAnimationTo,
  resolveNumberAnimationUseEasing,
  type NumberAnimationConfig,
} from 'yp-shared'

defineOptions({ name: 'YpNumberAnimation' })

const props = withDefaults(
  defineProps<{
    from?: number
    start?: number
    valueFrom?: number
    to?: number
    end?: number
    value?: number
    duration?: number
    precision?: number
    decimalPlaces?: number
    decimals?: number
    showSeparator?: boolean
    separator?: string
    groupSeparator?: string
    decimal?: string
    decimalSeparator?: string
    locale?: string
    active?: boolean
    animationStart?: boolean
    animation?: NumberAnimationConfig
    prefix?: string
    suffix?: string
    useEasing?: boolean
  }>(),
  {
    from: undefined,
    start: undefined,
    valueFrom: undefined,
    to: undefined,
    end: undefined,
    value: undefined,
    duration: undefined,
    precision: undefined,
    decimalPlaces: undefined,
    decimals: undefined,
    showSeparator: false,
    separator: undefined,
    groupSeparator: undefined,
    decimal: undefined,
    decimalSeparator: undefined,
    locale: undefined,
    active: true,
    // 避免 Boolean 未传变 false 误关自动播放
    animationStart: undefined,
    animation: undefined,
    prefix: '',
    suffix: '',
    useEasing: true,
  },
)

const emit = defineEmits<{
  finish: []
  start: []
}>()

const rootClass = computed(() => numberAnimationClassName(props))

const fromVal = computed(() => resolveNumberAnimationFrom(props))
const toVal = computed(() => resolveNumberAnimationTo(props))
const durationVal = computed(() => resolveNumberAnimationDuration(props))
const precisionVal = computed(() => resolveNumberAnimationPrecision(props))
const showSeparator = computed(() =>
  resolveNumberAnimationShowSeparator(props),
)
const separator = computed(() => resolveNumberAnimationSeparator(props))
const decimal = computed(() => resolveNumberAnimationDecimal(props))
const useEasing = computed(() => resolveNumberAnimationUseEasing(props))
const active = computed(() => resolveNumberAnimationActive(props))

function format(value: number) {
  return formatNumberAnimationValue(value, {
    precision: precisionVal.value,
    showSeparator: showSeparator.value,
    separator: separator.value,
    decimal: decimal.value,
    locale: props.locale,
    prefix: props.prefix,
    suffix: props.suffix,
  })
}

const current = ref(fromVal.value)
const display = computed(() => format(current.value))

let raf = 0
let animating = false

function stop() {
  if (raf) cancelAnimationFrame(raf)
  raf = 0
  animating = false
}

function run(from = fromVal.value, to = toVal.value) {
  stop()
  const duration = durationVal.value
  current.value = from
  if (from === to || duration <= 0) {
    current.value = to
    emit('finish')
    return
  }
  animating = true
  emit('start')
  const startAt = performance.now()
  const tick = (now: number) => {
    const t = Math.min(1, (now - startAt) / duration)
    const progress = resolveNumberAnimationProgress(t, useEasing.value)
    current.value = interpolateNumberValue(from, to, progress)
    if (t < 1) {
      raf = requestAnimationFrame(tick)
    } else {
      current.value = to
      animating = false
      raf = 0
      emit('finish')
    }
  }
  raf = requestAnimationFrame(tick)
}

function play() {
  if (animating) return
  run(fromVal.value, toVal.value)
}

/** TD StatisticInstanceFunctions.start */
function start() {
  play()
}

onMounted(() => {
  current.value = fromVal.value
  if (active.value) play()
})

watch(active, (next) => {
  if (next) play()
})

watch(
  () => [fromVal.value, toVal.value, durationVal.value, precisionVal.value],
  () => {
    if (active.value) play()
    else current.value = fromVal.value
  },
)

onUnmounted(stop)

defineExpose({
  play,
  start,
})
</script>
