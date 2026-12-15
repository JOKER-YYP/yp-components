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
        :class="'yp-statistic__trend--' + trend"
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
        :class="'yp-statistic__trend--' + trend"
        aria-hidden="true"
      >{{ trend === 'increase' ? '↑' : '↓' }}</span>
    </div>

    <div v-if="extra != null || $slots.extra" class="yp-statistic__extra">
      <slot name="extra">{{ extra }}</slot>
    </div>
  </div>
</template>

<script>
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

export default {
  name: 'YpStatistic',
  props: {
    title: String,
    label: String,
    value: [String, Number],
    precision: Number,
    decimalPlaces: Number,
    prefix: String,
    suffix: String,
    unit: String,
    loading: Boolean,
    groupSeparator: String,
    separator: String,
    decimalSeparator: String,
    formatter: Function,
    format: Function,
    color: String,
    trend: String,
    trendPlacement: String,
    valueStyle: [String, Object],
    tabularNums: Boolean,
    animation: Object,
    animationStart: Boolean,
    extra: String,
  },
  data() {
    return {
      animatedValue: null,
      _raf: 0,
    }
  },
  computed: {
    resolvedTitle() {
      return resolveStatisticTitle(this)
    },
    precisionResolved() {
      return resolveStatisticPrecision(this)
    },
    groupSeparatorResolved() {
      return resolveStatisticGroupSeparator(this)
    },
    decimalSeparatorResolved() {
      return resolveStatisticDecimalSeparator(this)
    },
    formatterResolved() {
      return resolveStatisticFormatter(this)
    },
    trendPlacementResolved() {
      return resolveStatisticTrendPlacement(this)
    },
    display() {
      const source =
        this.animatedValue != null ? this.animatedValue : this.value
      return formatStatisticValue(source, {
        precision: this.precisionResolved,
        groupSeparator: this.groupSeparatorResolved,
        decimalSeparator: this.decimalSeparatorResolved,
        formatter: this.formatterResolved,
      })
    },
    showTrendLeft() {
      const slots = this.$slots || {}
      const scoped = this.$scopedSlots || {}
      return (
        Boolean(this.trend) &&
        this.prefix == null &&
        !slots.prefix &&
        !scoped.prefix &&
        this.trendPlacementResolved === 'left'
      )
    },
    showTrendRight() {
      const slots = this.$slots || {}
      const scoped = this.$scopedSlots || {}
      return (
        Boolean(this.trend) &&
        this.suffix == null &&
        !slots.suffix &&
        !scoped.suffix &&
        this.trendPlacementResolved === 'right'
      )
    },
    rootClass() {
      return statisticClassName(this)
    },
    rootStyle() {
      if (!this.color || isStatisticColorPreset(this.color)) return undefined
      return { color: this.color }
    },
  },
  watch: {
    value: 'syncAnim',
    animationStart: 'syncAnim',
    animation: {
      deep: true,
      handler: 'syncAnim',
    },
  },
  mounted() {
    this.syncAnim()
  },
  beforeDestroy() {
    this.stopAnim()
  },
  beforeUnmount() {
    this.stopAnim()
  },
  methods: {
    stopAnim() {
      if (this._raf) {
        cancelAnimationFrame(this._raf)
        this._raf = 0
      }
    },
    startAnim(to) {
      this.stopAnim()
      const duration = (this.animation && this.animation.duration) || 2000
      const from = (this.animation && this.animation.valueFrom) || 0
      const start = performance.now()
      this.animatedValue = from
      const tick = (now) => {
        const progress = duration <= 0 ? 1 : (now - start) / duration
        this.animatedValue = interpolateStatisticValue(from, to, progress)
        if (progress < 1) {
          this._raf = requestAnimationFrame(tick)
        } else {
          this.animatedValue = to
          this._raf = 0
        }
      }
      this._raf = requestAnimationFrame(tick)
    },
    syncAnim() {
      const raw = this.value
      const numeric =
        typeof raw === 'number'
          ? raw
          : typeof raw === 'string' && /^-?\d+(\.\d+)?$/.test(String(raw).trim())
            ? Number(raw)
            : NaN
      if (this.animationStart && this.animation != null && Number.isFinite(numeric)) {
        this.startAnim(numeric)
      } else {
        this.stopAnim()
        this.animatedValue = null
      }
    },
  },
}
</script>
