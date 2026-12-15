<template>
  <div :class="rootClass" :style="rootStyle">
    <div v-if="resolvedTitle != null || $slots.title || $slots.label" class="yp-statistic__title">
      <slot name="title">
        <slot name="label">{{ resolvedTitle }}</slot>
      </slot>
    </div>

    <div class="yp-statistic__content" :style="valueStyle">
      <span
        v-if="showTrendLeft"
        class="yp-statistic__trend"
        :class="`yp-statistic__trend--${trend}`"
        aria-hidden="true"
      >{{ trend === 'increase' ? '↑' : '↓' }}</span>

      <span v-if="prefix != null || $slots.prefix" class="yp-statistic__prefix">
        <slot name="prefix">{{ prefix }}</slot>
      </span>

      <span class="yp-statistic__value">{{ display }}</span>

      <span v-if="unit != null || $slots.unit" class="yp-statistic__unit">
        <slot name="unit">{{ unit }}</slot>
      </span>

      <span v-if="suffix != null || $slots.suffix" class="yp-statistic__suffix">
        <slot name="suffix">{{ suffix }}</slot>
      </span>

      <span
        v-if="showTrendRight"
        class="yp-statistic__trend"
        :class="`yp-statistic__trend--${trend}`"
        aria-hidden="true"
      >{{ trend === 'increase' ? '↑' : '↓' }}</span>
    </div>

    <div v-if="extra != null || $slots.extra" class="yp-statistic__extra">
      <slot name="extra">{{ extra }}</slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import {
  formatStatisticValue,
  interpolateStatisticValue,
  isStatisticColorPreset,
  resolveStatisticDecimalSeparator,
  resolveStatisticFormatter,
  resolveStatisticGroupSeparator,
  resolveStatisticPrecision,
  resolveStatisticTitle,
  resolveStatisticTrendPlacement,
  statisticClassName,
} from 'yp-shared'

defineOptions({ name: 'YpStatistic' })

const props = withDefaults(
  defineProps<{
    title?: string
    label?: string
    value?: string | number
    precision?: number
    decimalPlaces?: number
    prefix?: string
    suffix?: string
    unit?: string
    loading?: boolean
    groupSeparator?: string
    separator?: string
    decimalSeparator?: string
    formatter?: (value: string | number) => string | number
    format?: (value: string | number) => string | number
    color?: string
    trend?: 'increase' | 'decrease'
    trendPlacement?: 'left' | 'right'
    valueStyle?: string | Record<string, string | number>
    tabularNums?: boolean
    animation?: { duration?: number; valueFrom?: number }
    animationStart?: boolean
    extra?: string
  }>(),
  {
    loading: false,
    animationStart: false,
    tabularNums: false,
  },
)

const resolvedTitle = computed(() => resolveStatisticTitle(props))
const precision = computed(() => resolveStatisticPrecision(props))
const groupSeparator = computed(() => resolveStatisticGroupSeparator(props))
const decimalSeparator = computed(() => resolveStatisticDecimalSeparator(props))
const formatter = computed(() => resolveStatisticFormatter(props))
const trendPlacement = computed(() => resolveStatisticTrendPlacement(props))

const animatedValue = ref<number | null>(null)
let raf = 0

function stopAnim() {
  if (raf) {
    cancelAnimationFrame(raf)
    raf = 0
  }
}

function startAnim(to: number) {
  stopAnim()
  const duration = props.animation?.duration ?? 2000
  const from = props.animation?.valueFrom ?? 0
  const start = performance.now()
  animatedValue.value = from

  const tick = (now: number) => {
    const progress = duration <= 0 ? 1 : (now - start) / duration
    animatedValue.value = interpolateStatisticValue(from, to, progress)
    if (progress < 1) {
      raf = requestAnimationFrame(tick)
    } else {
      animatedValue.value = to
      raf = 0
    }
  }
  raf = requestAnimationFrame(tick)
}

watch(
  () =>
    [
      props.value,
      props.animationStart,
      props.animation?.duration,
      props.animation?.valueFrom,
    ] as const,
  () => {
    const raw = props.value
    const numeric =
      typeof raw === 'number'
        ? raw
        : typeof raw === 'string' && /^-?\d+(\.\d+)?$/.test(raw.trim())
          ? Number(raw)
          : NaN

    if (
      props.animationStart &&
      props.animation != null &&
      Number.isFinite(numeric)
    ) {
      startAnim(numeric)
    } else {
      stopAnim()
      animatedValue.value = null
    }
  },
  { immediate: true },
)

onBeforeUnmount(stopAnim)

const display = computed(() => {
  const source =
    animatedValue.value != null ? animatedValue.value : props.value
  return formatStatisticValue(source, {
    precision: precision.value,
    groupSeparator: groupSeparator.value,
    decimalSeparator: decimalSeparator.value,
    formatter: formatter.value,
  })
})

const slots = defineSlots<{
  title?: () => unknown
  label?: () => unknown
  prefix?: () => unknown
  suffix?: () => unknown
  unit?: () => unknown
  extra?: () => unknown
}>()

const showTrendLeft = computed(
  () =>
    Boolean(props.trend) &&
    props.prefix == null &&
    !slots.prefix &&
    trendPlacement.value === 'left',
)
const showTrendRight = computed(
  () =>
    Boolean(props.trend) &&
    props.suffix == null &&
    !slots.suffix &&
    trendPlacement.value === 'right',
)

const rootClass = computed(() => statisticClassName(props))

const rootStyle = computed(() => {
  if (!props.color || isStatisticColorPreset(props.color)) return undefined
  return { color: props.color }
})

defineExpose({
  displayValue: display,
})
</script>
