<template>
  <div :class="wrapperClass">
    <div
      ref="runway"
      class="yp-slider__runway"
      :style="runwayStyle"
      @mousedown="onRunwayPointerDown"
      @touchstart.prevent="onRunwayPointerDown"
    >
      <div class="yp-slider__bar" :style="barStyle" />

      <span
        v-for="(stop, idx) in stopPercents"
        :key="'stop-' + idx"
        class="yp-slider__stop"
        :style="positionStyle(stop)"
      />

      <div
        v-for="mark in markItems"
        :key="'mark-' + mark.value"
        class="yp-slider__mark"
        :style="positionStyle(percentOf(mark.value))"
      >
        <span class="yp-slider__mark-text" :style="mark.style">{{ mark.label }}</span>
      </div>

      <div
        v-for="(thumb, idx) in thumbs"
        :key="'thumb-' + idx"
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
          :tabindex="disabled ? -1 : 0"
          :aria-valuemin="minValue"
          :aria-valuemax="maxValue"
          :aria-valuenow="thumb"
          :aria-disabled="disabled || undefined"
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
      v-if="showInputResolved"
      class="yp-slider__number"
      type="number"
      :min="minValue"
      :max="maxValue"
      :step="numberStep"
      :value="singleValue"
      :disabled="disabled"
      @change="onNumberChange"
    />
  </div>
</template>

<script lang="ts">
import Vue, { type PropType } from 'vue'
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
  type SliderMarks,
  type SliderValue,
} from 'yp-shared'

export default Vue.extend({
  name: 'YpSlider',
  props: {
    value: { type: [Number, Array] as PropType<SliderValue>, default: 0 },
    size: String,
    disabled: Boolean,
    min: { type: Number, default: 0 },
    max: { type: Number, default: 100 },
    step: { type: [Number, String] as PropType<number | 'mark' | null>, default: 1 },
    block: Boolean,
    range: Boolean,
    vertical: Boolean,
    layout: String as PropType<'horizontal' | 'vertical'>,
    orientation: String as PropType<'horizontal' | 'vertical'>,
    height: { type: [Number, String], default: 200 },
    reverse: Boolean,
    showStops: Boolean,
    showStep: Boolean,
    dots: Boolean,
    marks: [Array, Object] as PropType<SliderMarks>,
    included: { type: Boolean, default: true },
    showTooltip: { type: Boolean, default: undefined },
    tooltip: { type: Boolean, default: undefined },
    alwaysShowTooltip: Boolean,
    formatTooltip: Function as PropType<(value: number) => string | number | null>,
    tipFormatter: Function as PropType<(value: number) => string | number | null>,
    label: [Boolean, String, Function] as PropType<
      boolean | string | ((value: number) => string)
    >,
    showInput: Boolean,
    inputNumberProps: [Boolean, Object] as PropType<boolean | Record<string, unknown>>,
    keyboard: { type: Boolean, default: true },
  },
  data() {
    return {
      inner: this.value as SliderValue,
      draggingIndex: -1,
      hoveringIndex: -1,
    }
  },
  computed: {
    minValue(): number {
      return resolveSliderMin(this.$props)
    },
    maxValue(): number {
      return resolveSliderMax(this.$props)
    },
    stepValue(): number | 'mark' | null {
      return resolveSliderStep(this.$props)
    },
    isVertical(): boolean {
      return resolveSliderVertical(this.$props)
    },
    isRange(): boolean {
      return Boolean(this.range)
    },
    isReverse(): boolean {
      return Boolean(this.reverse)
    },
    showTip(): boolean {
      return resolveSliderShowTooltip(this.$props)
    },
    showInputResolved(): boolean {
      return resolveSliderShowInput(this.$props)
    },
    markItems() {
      return normalizeSliderMarks(this.marks).filter(
        (m) => m.value >= this.minValue && m.value <= this.maxValue,
      )
    },
    markValues(): number[] {
      return this.markItems.map((m) => m.value)
    },
    normalized(): SliderValue {
      if (this.isRange) {
        return normalizeSliderRange(
          this.inner,
          this.minValue,
          this.maxValue,
          this.stepValue,
          this.markValues,
        )
      }
      return normalizeSliderSingle(
        Array.isArray(this.inner) ? this.inner[0] : this.inner,
        this.minValue,
        this.maxValue,
        this.stepValue,
        this.markValues,
      )
    },
    thumbs(): number[] {
      return this.isRange
        ? (this.normalized as [number, number])
        : [this.normalized as number]
    },
    singleValue(): number {
      return this.isRange ? this.thumbs[0] : (this.normalized as number)
    },
    numberStep(): number {
      return typeof this.stepValue === 'number' ? this.stepValue : 1
    },
    stopPercents(): number[] {
      return getSliderVisibleStopPercents({
        min: this.minValue,
        max: this.maxValue,
        step: this.stepValue,
        markValues: this.markValues,
        showStops: resolveSliderShowStops(this.$props),
        range: this.isRange,
        values: this.thumbs,
        reverse: this.isReverse,
      })
    },
    wrapperClass(): string {
      return sliderClassName({
        ...this.$props,
        vertical: this.isVertical,
        dragging: this.draggingIndex >= 0,
      })
    },
    runwayStyle(): Record<string, string> | undefined {
      if (!this.isVertical) return undefined
      const h = this.height ?? 200
      return { height: typeof h === 'number' ? `${h}px` : String(h) }
    },
    barStyle(): Record<string, string> {
      if (this.isRange) {
        const [a, b] = this.thumbs as [number, number]
        const p1 = this.percentOf(a)
        const p2 = this.percentOf(b)
        const start = Math.min(p1, p2)
        const span = Math.abs(p2 - p1)
        return this.isVertical
          ? { bottom: `${start}%`, height: `${span}%` }
          : { left: `${start}%`, width: `${span}%` }
      }
      const pct = this.percentOf(this.singleValue)
      if (this.isReverse) {
        return this.isVertical
          ? { bottom: `${pct}%`, height: `${100 - pct}%` }
          : { left: `${pct}%`, width: `${100 - pct}%` }
      }
      return this.isVertical
        ? { bottom: '0%', height: `${pct}%` }
        : { left: '0%', width: `${pct}%` }
    },
  },
  watch: {
    value(v: SliderValue) {
      this.inner = v
    },
  },
  beforeDestroy() {
    this.cleanupDrag()
  },
  methods: {
    percentOf(value: number): number {
      return sliderValueToPercent(value, this.minValue, this.maxValue, this.isReverse)
    },
    positionStyle(percent: number): Record<string, string> {
      return this.isVertical ? { bottom: `${percent}%` } : { left: `${percent}%` }
    },
    tipText(value: number): string {
      return formatSliderTooltip(value, this.$props) ?? ''
    },
    commit(next: SliderValue, end = false) {
      this.inner = next
      this.$emit('input', next)
      this.$emit('change', next)
      if (end) {
        this.$emit('changeEnd', next)
        this.$emit('afterChange', next)
      }
    },
    valueFromClient(clientX: number, clientY: number): number {
      const el = this.$refs.runway as HTMLElement | undefined
      if (!el) return this.minValue
      const rect = el.getBoundingClientRect()
      let percent: number
      if (this.isVertical) {
        percent = rect.height ? ((rect.bottom - clientY) / rect.height) * 100 : 0
      } else {
        percent = rect.width ? ((clientX - rect.left) / rect.width) * 100 : 0
      }
      percent = Math.min(100, Math.max(0, percent))
      const raw = sliderPercentToValue(
        percent,
        this.minValue,
        this.maxValue,
        this.isReverse,
      )
      return roundSliderToStep(
        raw,
        this.minValue,
        this.maxValue,
        this.stepValue,
        this.markValues,
      )
    },
    nearestThumbIndex(value: number): number {
      if (!this.isRange) return 0
      const [a, b] = this.thumbs as [number, number]
      return Math.abs(a - value) <= Math.abs(b - value) ? 0 : 1
    },
    applyThumb(index: number, value: number, end = false) {
      if (!this.isRange) {
        this.commit(value, end)
        return
      }
      const next = [...(this.thumbs as [number, number])] as [number, number]
      next[index] = value
      if (next[0] > next[1]) {
        next.reverse()
        if (this.draggingIndex === 0) this.draggingIndex = 1
        else if (this.draggingIndex === 1) this.draggingIndex = 0
      }
      this.commit(next, end)
    },
    startDrag(index: number, e: MouseEvent | TouchEvent) {
      if (this.disabled) return
      this.draggingIndex = index
      const point = 'touches' in e ? e.touches[0] : e
      this.applyThumb(index, this.valueFromClient(point.clientX, point.clientY))
      window.addEventListener('mousemove', this.onDragging)
      window.addEventListener('mouseup', this.onDragEnd)
      window.addEventListener('touchmove', this.onDragging, { passive: false } as AddEventListenerOptions)
      window.addEventListener('touchend', this.onDragEnd)
    },
    onRunwayPointerDown(e: MouseEvent | TouchEvent) {
      if (this.disabled) return
      const point = 'touches' in e ? e.touches[0] : e
      const value = this.valueFromClient(point.clientX, point.clientY)
      this.startDrag(this.nearestThumbIndex(value), e)
    },
    onDragging(e: MouseEvent | TouchEvent) {
      if (this.draggingIndex < 0) return
      if ('touches' in e) e.preventDefault()
      const point = 'touches' in e ? e.touches[0] : e
      this.applyThumb(this.draggingIndex, this.valueFromClient(point.clientX, point.clientY))
    },
    onDragEnd() {
      if (this.draggingIndex < 0) return
      this.draggingIndex = -1
      this.cleanupDrag()
      this.$emit('changeEnd', this.normalized)
      this.$emit('afterChange', this.normalized)
    },
    cleanupDrag() {
      window.removeEventListener('mousemove', this.onDragging)
      window.removeEventListener('mouseup', this.onDragEnd)
      window.removeEventListener('touchmove', this.onDragging)
      window.removeEventListener('touchend', this.onDragEnd)
    },
    onThumbKeydown(index: number, e: KeyboardEvent) {
      if (this.disabled || this.keyboard === false) return
      const step =
        typeof this.stepValue === 'number' && this.stepValue > 0 ? this.stepValue : 1
      const current = this.thumbs[index]
      let next = current
      const reverse = this.isReverse
      const decKeys = this.isVertical
        ? reverse
          ? ['ArrowUp', 'ArrowRight']
          : ['ArrowDown', 'ArrowLeft']
        : reverse
          ? ['ArrowRight', 'ArrowDown']
          : ['ArrowLeft', 'ArrowDown']
      const incKeys = this.isVertical
        ? reverse
          ? ['ArrowDown', 'ArrowLeft']
          : ['ArrowUp', 'ArrowRight']
        : reverse
          ? ['ArrowLeft', 'ArrowUp']
          : ['ArrowRight', 'ArrowUp']

      if (decKeys.includes(e.key)) next = current - step
      else if (incKeys.includes(e.key)) next = current + step
      else if (e.key === 'Home') next = this.minValue
      else if (e.key === 'End') next = this.maxValue
      else return

      e.preventDefault()
      this.applyThumb(
        index,
        roundSliderToStep(
          next,
          this.minValue,
          this.maxValue,
          this.stepValue,
          this.markValues,
        ),
        true,
      )
    },
    onNumberChange(e: Event) {
      const raw = Number((e.target as HTMLInputElement).value)
      if (!Number.isFinite(raw)) return
      this.commit(
        roundSliderToStep(
          raw,
          this.minValue,
          this.maxValue,
          this.stepValue,
          this.markValues,
        ),
        true,
      )
    },
  },
})
</script>
