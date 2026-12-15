<template>
  <div
    :class="wrapperClass"
    role="slider"
    :tabindex="mergedReadonly ? -1 : 0"
    :aria-valuenow="current"
    :aria-valuemin="0"
    :aria-valuemax="starCount"
    :aria-disabled="mergedReadonly || undefined"
    :style="rootStyle"
    @mouseleave="onLeave"
    @keydown="onKeydown"
  >
    <span
      v-for="n in starCount"
      :key="n"
      class="yp-rate__item"
      :class="{
        'yp-rate__item--half': fillOf(n) > 0 && fillOf(n) < 1,
        'yp-rate__item--full': fillOf(n) === 1,
      }"
      :title="tooltips && tooltips[n - 1]"
      @mousemove="onItemMove(n, $event)"
      @click="onItemClick(n, $event)"
    >
      <span class="yp-rate__icon" :style="{ color: voidColor }">
        <slot name="character" :value="n">
          <svg
            v-if="useDefaultStar"
            class="yp-rate__star-svg"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path :d="starPath" />
          </svg>
          <span v-else class="yp-rate__char">{{ characterResolved }}</span>
        </slot>
      </span>
      <span
        class="yp-rate__decimal"
        :style="{ width: fillOf(n) * 100 + '%', color: activeColor }"
      >
        <span class="yp-rate__icon">
          <slot name="character" :value="n">
            <svg
              v-if="useDefaultStar"
              class="yp-rate__star-svg"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path :d="starPath" />
            </svg>
            <span v-else class="yp-rate__char">{{ characterResolved }}</span>
          </slot>
        </span>
      </span>
    </span>

    <span
      v-if="suffixText"
      class="yp-rate__text"
      :style="textColor ? { color: textColor } : undefined"
    >
      {{ suffixText }}
    </span>
  </div>
</template>

<script lang="ts">
import Vue, { type PropType } from 'vue'
import {
  calcRateValueFromPointer,
  getRateItemFill,
  getRateText,
  isDefaultRateCharacter,
  normalizeRateValue,
  RATE_STAR_PATH,
  rateClassName,
  resolveRateActiveColor,
  resolveRateCharacter,
  resolveRateClearable,
  resolveRateCount,
  resolveRateReadonly,
  resolveRateVoidColor,
} from 'yp-shared'

export default Vue.extend({
  name: 'YpRate',
  props: {
    value: { type: Number, default: 0 },
    size: String,
    disabled: Boolean,
    readonly: Boolean,
    count: { type: Number, default: 5 },
    max: Number,
    allowHalf: Boolean,
    clearable: Boolean,
    allowClear: Boolean,
    colors: [Array, Object] as PropType<string[] | Record<number, string>>,
    color: [String, Array] as PropType<string | [string, string?]>,
    voidColor: String,
    disabledVoidColor: String,
    lowThreshold: { type: Number, default: 2 },
    highThreshold: { type: Number, default: 4 },
    showText: Boolean,
    texts: Array as PropType<string[]>,
    textColor: String,
    showScore: Boolean,
    scoreTemplate: { type: String, default: '{value}' },
    character: String,
    icon: [String, Array] as PropType<string | [string, string?]>,
    tooltips: Array as PropType<string[]>,
    gap: [Number, String],
    keyboard: { type: Boolean, default: true },
  },
  data() {
    return {
      hoverValue: 0,
      inner: this.value as number,
      starPath: RATE_STAR_PATH,
    }
  },
  computed: {
    starCount(): number {
      return resolveRateCount(this.$props)
    },
    mergedReadonly(): boolean {
      return resolveRateReadonly(this.$props)
    },
    canClear(): boolean {
      return resolveRateClearable(this.$props)
    },
    characterResolved(): string {
      return resolveRateCharacter(this.$props)
    },
    useDefaultStar(): boolean {
      return !this.$scopedSlots.character && isDefaultRateCharacter(this.$props)
    },
    current(): number {
      return normalizeRateValue(this.inner, this.starCount, Boolean(this.allowHalf))
    },
    displayValue(): number {
      return this.hoverValue || this.current
    },
    activeColor(): string {
      return resolveRateActiveColor(this.displayValue, this.$props)
    },
    voidColor(): string {
      return resolveRateVoidColor(this.$props)
    },
    suffixText(): string {
      return getRateText(this.displayValue, this.$props)
    },
    wrapperClass(): string {
      return rateClassName({
        ...this.$props,
        hovering: this.hoverValue > 0,
      })
    },
    rootStyle(): Record<string, string> | undefined {
      if (this.gap == null) return undefined
      const g = typeof this.gap === 'number' ? `${this.gap}px` : String(this.gap)
      return { '--yp-rate-gap': g }
    },
  },
  watch: {
    value(v: number) {
      this.inner = v
    },
  },
  methods: {
    fillOf(n: number): number {
      return getRateItemFill(n, this.displayValue)
    },
    pointerRatio(e: MouseEvent): number {
      const el = e.currentTarget as HTMLElement
      const rect = el.getBoundingClientRect()
      if (!rect.width) return 1
      return Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width))
    },
    onItemMove(index: number, e: MouseEvent) {
      if (this.mergedReadonly) return
      const next = calcRateValueFromPointer(
        index,
        this.pointerRatio(e),
        Boolean(this.allowHalf),
      )
      if (this.hoverValue !== next) {
        this.hoverValue = next
        this.$emit('hoverChange', next)
      }
    },
    onLeave() {
      if (this.hoverValue) {
        this.hoverValue = 0
        this.$emit('hoverChange', 0)
      }
    },
    commit(next: number) {
      this.inner = next
      this.$emit('input', next)
      this.$emit('change', next)
    },
    onItemClick(index: number, e: MouseEvent) {
      if (this.mergedReadonly) return
      let next = calcRateValueFromPointer(
        index,
        this.pointerRatio(e),
        Boolean(this.allowHalf),
      )
      if (this.canClear && next === this.current) {
        next = 0
        this.$emit('clear')
      }
      this.commit(next)
    },
    onKeydown(e: KeyboardEvent) {
      if (this.mergedReadonly || this.keyboard === false) return
      const step = this.allowHalf ? 0.5 : 1
      let next = this.current
      if (e.key === 'ArrowRight' || e.key === 'ArrowUp') next = this.current + step
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') next = this.current - step
      else if (e.key === 'Home') next = 0
      else if (e.key === 'End') next = this.starCount
      else return
      e.preventDefault()
      this.commit(normalizeRateValue(next, this.starCount, Boolean(this.allowHalf)))
    },
  },
})
</script>
