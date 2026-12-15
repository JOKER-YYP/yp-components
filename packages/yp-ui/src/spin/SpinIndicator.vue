<template>
  <svg
    v-if="percent != null"
    class="yp-spin__indicator yp-spin__indicator--progress yp-spin__progress"
    :class="{ 'yp-spin__progress--auto': percent === 'auto' }"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <circle class="yp-spin__progress-track" cx="12" cy="12" r="10" />
    <circle
      class="yp-spin__progress-bar"
      cx="12"
      cy="12"
      r="10"
      :style="percent === 'auto' ? undefined : progressStyle"
      :stroke-dasharray="percent === 'auto' ? undefined : circumference"
      :stroke-dashoffset="percent === 'auto' ? undefined : dashoffset"
    />
  </svg>
  <div v-else class="yp-spin__indicator" aria-hidden="true" />
</template>

<script>
import { SPIN_PROGRESS_CIRCUMFERENCE, spinProgressDashoffset } from 'yp-shared'

export default {
  name: 'YpSpinIndicator',
  props: {
    percent: [Number, String],
  },
  computed: {
    circumference() {
      return SPIN_PROGRESS_CIRCUMFERENCE
    },
    dashoffset() {
      return typeof this.percent === 'number' ? spinProgressDashoffset(this.percent) : 0
    },
    progressStyle() {
      return {
        strokeDasharray: `${this.circumference}`,
        strokeDashoffset: `${this.dashoffset}`,
      }
    },
  },
}
</script>
