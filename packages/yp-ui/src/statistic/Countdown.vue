<template>
  <div :class="rootClass">
    <div v-if="resolvedTitle != null || $slots.title || $slots.label" class="yp-statistic__title">
      <slot name="title">
        <slot name="label">{{ resolvedTitle }}</slot>
      </slot>
    </div>

    <div class="yp-statistic__content" :style="valueStyle">
      <span v-if="prefix != null || $slots.prefix" class="yp-statistic__prefix">
        <slot name="prefix">{{ prefix }}</slot>
      </span>
      <span class="yp-statistic__value">{{ display }}</span>
      <span v-if="suffix != null || $slots.suffix" class="yp-statistic__suffix">
        <slot name="suffix">{{ suffix }}</slot>
      </span>
    </div>
  </div>
</template>

<script>
import {
  formatCountdown,
  resolveStatisticTargetMs,
  resolveStatisticTitle,
  statisticCountdownClassName,
} from 'yp-shared'

export default {
  name: 'YpStatisticCountdown',
  props: {
    title: String,
    label: String,
    value: [Number, String, Date],
    format: {
      type: String,
      default: 'HH:mm:ss',
    },
    prefix: String,
    suffix: String,
    valueStyle: [String, Object],
  },
  data() {
    return {
      remainMs: 0,
      finished: false,
      _timer: 0,
    }
  },
  computed: {
    resolvedTitle() {
      return resolveStatisticTitle(this)
    },
    display() {
      return formatCountdown(this.remainMs, this.format)
    },
    rootClass() {
      return statisticCountdownClassName()
    },
  },
  watch: {
    value() {
      this.start()
    },
  },
  mounted() {
    this.start()
  },
  beforeDestroy() {
    this.stop()
  },
  beforeUnmount() {
    this.stop()
  },
  methods: {
    tick() {
      const target = resolveStatisticTargetMs(this.value)
      if (target == null) {
        this.remainMs = 0
        return
      }
      const next = Math.max(0, target - Date.now())
      this.remainMs = next
      this.$emit('change', next)
      if (next <= 0 && !this.finished) {
        this.finished = true
        this.$emit('finish')
        this.stop()
      }
    },
    stop() {
      if (this._timer) {
        clearInterval(this._timer)
        this._timer = 0
      }
    },
    start() {
      this.stop()
      this.finished = false
      this.tick()
      this._timer = setInterval(() => this.tick(), 1000)
    },
  },
}
</script>
