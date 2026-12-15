<template>
  <div :class="wrapperClass">
    <div
      ref="runwayRef"
      class="yp-slider__runway"
      :style="runwayStyle"
      @mousedown="onRunwayPointerDown"
      @touchstart.prevent="onRunwayPointerDown"
    >
      <div class="yp-slider__bar" :style="barStyle" />

      <span
        v-for="(stop, idx) in stopPercents"
        :key="`stop-${idx}`"
        class="yp-slider__stop"
        :style="positionStyle(stop)"
      />

      <div
        v-for="mark in markItems"
        :key="`mark-${mark.value}`"
        class="yp-slider__mark"
        :style="positionStyle(percentOf(mark.value))"
      >
        <span class="yp-slider__mark-text" :style="mark.style">{{ mark.label }}</span>
      </div>

      <div
        v-for="(thumb, idx) in thumbs"
        :key="`thumb-${idx}`"
        class="yp-slider__button-wrap"
        :class="{ 'yp-slider__button-wrap--active': draggingIndex === idx }"
        :style="positionStyle(percentOf(thumb))"
      >
        <div
          v-if="showTip && (alwaysShowTooltip || hoveringIndex === idx || draggingIndex === idx)"
          class="yp-slider__tooltip"
        >
          {{ tipText(thumb) }}
        </div>
        <div
          class="yp-slider__button"
          role="slider"
          :tabindex="mergedDisabled ? -1 : 0"
          :aria-valuemin="minValue"
          :aria-valuemax="maxValue"
          :aria-valuenow="thumb"
          :aria-disabled="mergedDisabled || undefined"
          :aria-orientation="isVertical ? 'vertical' : 'horizontal'"
          @mousedown.stop="startDrag(idx, $event)"
          @touchstart.stop.prevent="startDrag(idx, $event)"
          @mouseenter="hoveringIndex = idx"
          @mouseleave="hoveringIndex = -1"
          @keydown="onThumbKeydown(idx, $event)"
          @focus="hoveringIndex = idx"
          @blur="hoveringIndex = -1"
        />
      </div>
    </div>

    <input
      v-if="showInput"
      class="yp-slider__number"
      type="number"
      :min="minValue"
      :max="maxValue"
      :step="numberStep"
      :value="singleValue"
      :disabled="mergedDisabled"
      @change="onNumberChange"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import {
  formatSliderTooltip,
  getSliderVisibleStopPercents,
  normalizeSliderMarks,
  normalizeSliderRange,
  normalizeSliderSingle,
  resolveSliderMax,
  resolveSliderMin,
  resolveSliderShowInput,
  resolveSliderShowStops,
  resolveSliderShowTooltip,
  resolveSliderStep,
  resolveSliderVertical,
  roundSliderToStep,
  sliderClassName,
  sliderPercentToValue,
  sliderValueToPercent,
  type SliderBaseProps,
  type SliderValue,
} from 'yp-shared'
import { useFormContext } from '../form/context'

defineOptions({ name: 'YpSlider' })

const props = withDefaults(
  defineProps<
    SliderBaseProps & {
      modelValue?: SliderValue
    }
  >(),
  {
    min: 0,
    max: 100,
    step: 1,
    modelValue: 0,
    included: true,
    keyboard: true,
    // Boolean 缺省用 undefined，避免 Vue 默认 false 误伤
    disabled: undefined,
    range: undefined,
    vertical: undefined,
    reverse: undefined,
    showStops: undefined,
    showStep: undefined,
    dots: undefined,
    showTooltip: undefined,
    tooltip: undefined,
    alwaysShowTooltip: undefined,
    showInput: undefined,
    block: undefined,
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: SliderValue]
  change: [value: SliderValue]
  changeEnd: [value: SliderValue]
  afterChange: [value: SliderValue]
}>()

const form = useFormContext()
const runwayRef = ref<HTMLElement | null>(null)
const draggingIndex = ref(-1)
const hoveringIndex = ref(-1)
const inner = ref<SliderValue>(props.modelValue ?? 0)

watch(
  () => props.modelValue,
  (v) => {
    if (v !== undefined) inner.value = v
  },
)

const mergedDisabled = computed(() => Boolean(props.disabled ?? form?.disabled.value))
const minValue = computed(() => resolveSliderMin(props))
const maxValue = computed(() => resolveSliderMax(props))
const stepValue = computed(() => resolveSliderStep(props))
const isVertical = computed(() => resolveSliderVertical(props))
const isRange = computed(() => Boolean(props.range))
const isReverse = computed(() => Boolean(props.reverse))
const showStops = computed(() => resolveSliderShowStops(props))
const showTip = computed(() => resolveSliderShowTooltip(props))
const showInput = computed(() => resolveSliderShowInput(props))
const markItems = computed(() =>
  normalizeSliderMarks(props.marks).filter(
    (m) => m.value >= minValue.value && m.value <= maxValue.value,
  ),
)
const markValues = computed(() => markItems.value.map((m) => m.value))

const normalized = computed(() => {
  if (isRange.value) {
    return normalizeSliderRange(
      inner.value,
      minValue.value,
      maxValue.value,
      stepValue.value,
      markValues.value,
    )
  }
  return normalizeSliderSingle(
    Array.isArray(inner.value) ? inner.value[0] : inner.value,
    minValue.value,
    maxValue.value,
    stepValue.value,
    markValues.value,
  )
})

const thumbs = computed(() =>
  isRange.value ? (normalized.value as [number, number]) : [normalized.value as number],
)
const singleValue = computed(() => (isRange.value ? thumbs.value[0] : (normalized.value as number)))
const numberStep = computed(() =>
  typeof stepValue.value === 'number' ? stepValue.value : 1,
)

const stopPercents = computed(() =>
  getSliderVisibleStopPercents({
    min: minValue.value,
    max: maxValue.value,
    step: stepValue.value,
    markValues: markValues.value,
    showStops: showStops.value,
    range: isRange.value,
    values: thumbs.value,
    reverse: isReverse.value,
  }),
)

const wrapperClass = computed(() =>
  sliderClassName({
    ...props,
    disabled: mergedDisabled.value,
    vertical: isVertical.value,
    dragging: draggingIndex.value >= 0,
  }),
)

const runwayStyle = computed(() => {
  if (!isVertical.value) return undefined
  const h = props.height ?? 200
  return { height: typeof h === 'number' ? `${h}px` : h }
})

const barStyle = computed(() => {
  if (isRange.value) {
    const [a, b] = thumbs.value as [number, number]
    const p1 = percentOf(a)
    const p2 = percentOf(b)
    const start = Math.min(p1, p2)
    const span = Math.abs(p2 - p1)
    return isVertical.value
      ? { bottom: `${start}%`, height: `${span}%` }
      : { left: `${start}%`, width: `${span}%` }
  }
  const pct = percentOf(singleValue.value)
  if (isReverse.value) {
    return isVertical.value
      ? { bottom: `${pct}%`, height: `${100 - pct}%` }
      : { left: `${pct}%`, width: `${100 - pct}%` }
  }
  return isVertical.value
    ? { bottom: '0%', height: `${pct}%` }
    : { left: '0%', width: `${pct}%` }
})

function percentOf(value: number): number {
  return sliderValueToPercent(value, minValue.value, maxValue.value, isReverse.value)
}

function positionStyle(percent: number): Record<string, string> {
  return isVertical.value ? { bottom: `${percent}%` } : { left: `${percent}%` }
}

function tipText(value: number): string {
  return formatSliderTooltip(value, props) ?? ''
}

function commit(next: SliderValue, end = false) {
  inner.value = next
  emit('update:modelValue', next)
  emit('change', next)
  if (end) {
    emit('changeEnd', next)
    emit('afterChange', next)
  }
}

function valueFromClient(clientX: number, clientY: number): number {
  const el = runwayRef.value
  if (!el) return minValue.value
  const rect = el.getBoundingClientRect()
  let percent: number
  if (isVertical.value) {
    percent = rect.height ? ((rect.bottom - clientY) / rect.height) * 100 : 0
  } else {
    percent = rect.width ? ((clientX - rect.left) / rect.width) * 100 : 0
  }
  percent = Math.min(100, Math.max(0, percent))
  const raw = sliderPercentToValue(percent, minValue.value, maxValue.value, isReverse.value)
  return roundSliderToStep(raw, minValue.value, maxValue.value, stepValue.value, markValues.value)
}

function nearestThumbIndex(value: number): number {
  if (!isRange.value) return 0
  const [a, b] = thumbs.value as [number, number]
  return Math.abs(a - value) <= Math.abs(b - value) ? 0 : 1
}

function applyThumb(index: number, value: number, end = false) {
  if (!isRange.value) {
    commit(value, end)
    return
  }
  const next = [...(thumbs.value as [number, number])] as [number, number]
  next[index] = value
  if (next[0] > next[1]) {
    // 交叉时交换并切换拖拽索引
    next.reverse()
    if (draggingIndex.value === 0) draggingIndex.value = 1
    else if (draggingIndex.value === 1) draggingIndex.value = 0
  }
  commit(next, end)
}

function startDrag(index: number, e: MouseEvent | TouchEvent) {
  if (mergedDisabled.value) return
  draggingIndex.value = index
  const point = 'touches' in e ? e.touches[0] : e
  applyThumb(index, valueFromClient(point.clientX, point.clientY))
  window.addEventListener('mousemove', onDragging)
  window.addEventListener('mouseup', onDragEnd)
  window.addEventListener('touchmove', onDragging, { passive: false })
  window.addEventListener('touchend', onDragEnd)
}

function onRunwayPointerDown(e: MouseEvent | TouchEvent) {
  if (mergedDisabled.value) return
  const point = 'touches' in e ? e.touches[0] : e
  const value = valueFromClient(point.clientX, point.clientY)
  const index = nearestThumbIndex(value)
  startDrag(index, e)
}

function onDragging(e: MouseEvent | TouchEvent) {
  if (draggingIndex.value < 0) return
  if ('touches' in e) e.preventDefault()
  const point = 'touches' in e ? e.touches[0] : e
  applyThumb(draggingIndex.value, valueFromClient(point.clientX, point.clientY))
}

function onDragEnd() {
  if (draggingIndex.value < 0) return
  draggingIndex.value = -1
  cleanupDrag()
  const next = isRange.value
    ? (normalized.value as [number, number])
    : (normalized.value as number)
  emit('changeEnd', next)
  emit('afterChange', next)
}

function cleanupDrag() {
  window.removeEventListener('mousemove', onDragging)
  window.removeEventListener('mouseup', onDragEnd)
  window.removeEventListener('touchmove', onDragging)
  window.removeEventListener('touchend', onDragEnd)
}

function onThumbKeydown(index: number, e: KeyboardEvent) {
  if (mergedDisabled.value || props.keyboard === false) return
  const step =
    typeof stepValue.value === 'number' && stepValue.value > 0 ? stepValue.value : 1
  const current = thumbs.value[index]
  let next = current
  const reverse = isReverse.value
  const decKeys = isVertical.value
    ? reverse
      ? ['ArrowUp', 'ArrowRight']
      : ['ArrowDown', 'ArrowLeft']
    : reverse
      ? ['ArrowRight', 'ArrowDown']
      : ['ArrowLeft', 'ArrowDown']
  const incKeys = isVertical.value
    ? reverse
      ? ['ArrowDown', 'ArrowLeft']
      : ['ArrowUp', 'ArrowRight']
    : reverse
      ? ['ArrowLeft', 'ArrowUp']
      : ['ArrowRight', 'ArrowUp']

  if (decKeys.includes(e.key)) next = current - step
  else if (incKeys.includes(e.key)) next = current + step
  else if (e.key === 'Home') next = minValue.value
  else if (e.key === 'End') next = maxValue.value
  else return

  e.preventDefault()
  const rounded = roundSliderToStep(
    next,
    minValue.value,
    maxValue.value,
    stepValue.value,
    markValues.value,
  )
  applyThumb(index, rounded, true)
}

function onNumberChange(e: Event) {
  const raw = Number((e.target as HTMLInputElement).value)
  if (!Number.isFinite(raw)) return
  const rounded = roundSliderToStep(
    raw,
    minValue.value,
    maxValue.value,
    stepValue.value,
    markValues.value,
  )
  commit(rounded, true)
}

onBeforeUnmount(cleanupDrag)
</script>
