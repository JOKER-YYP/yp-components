<template>
  <div :class="rootClass" :style="rootStyle" role="progressbar" :aria-valuenow="pct" aria-valuemin="0" aria-valuemax="100">
    <template v-if="isCircle">
      <div class="yp-progress__ring" :style="{ width: ring + 'px', height: ring + 'px' }">
        <svg :width="ring" :height="ring" :viewBox="`0 0 ${ring} ${ring}`" :style="svgRotateStyle">
          <circle
            :cx="cx"
            :cy="cy"
            :r="radius"
            fill="none"
            :stroke="trail"
            :stroke-width="stroke"
            :stroke-dasharray="trailDash"
            :stroke-dashoffset="0"
            :stroke-linecap="linecap"
          />
          <circle
            v-if="successPct > 0"
            :cx="cx"
            :cy="cy"
            :r="radius"
            fill="none"
            :stroke="successColor"
            :stroke-width="stroke"
            :stroke-dasharray="circ"
            :stroke-dashoffset="successOffset"
            :stroke-linecap="linecap"
          />
          <circle
            :cx="cx"
            :cy="cy"
            :r="radius"
            fill="none"
            :stroke="fillStroke"
            :stroke-width="stroke"
            :stroke-dasharray="circ"
            :stroke-dashoffset="offset"
            :stroke-linecap="linecap"
          />
        </svg>
        <span v-if="showInfo" class="yp-progress__ring-text">
          <slot :percent="pct">
            <svg
              v-if="statusIcon"
              class="yp-progress__icon"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                :d="statusIcon"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            <template v-else>{{ infoText }}</template>
          </slot>
        </span>
      </div>
    </template>

    <template v-else-if="stepsInfo">
      <div
        class="yp-progress__steps"
        :style="{
          '--yp-progress-stroke': stroke + 'px',
          '--yp-progress-step-gap': stepsInfo.gap + 'px',
          '--yp-progress-fill': fillCss,
          '--yp-progress-trail': trail,
        }"
      >
        <span
          v-for="i in stepsInfo.count"
          :key="i"
          class="yp-progress__step"
          :class="{ 'yp-progress__step--active': i <= activeSteps }"
        />
      </div>
      <span v-if="showInfo && !textInside" class="yp-progress__text">
        <slot :percent="pct">
          <svg
            v-if="statusIcon"
            class="yp-progress__icon"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <path
              :d="statusIcon"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <template v-else>{{ infoText }}</template>
        </slot>
      </span>
    </template>

    <template v-else>
      <div class="yp-progress__line">
        <div
          class="yp-progress__outer"
          :style="{
            height: stroke + 'px',
            background: trail,
            borderRadius: radiusCss,
          }"
        >
          <div
            v-if="successPct > 0"
            class="yp-progress__success"
            :style="{ width: successPct + '%', background: successColor }"
          />
          <div
            class="yp-progress__inner"
            :style="{
              width: indeterminate ? undefined : pct + '%',
              background: fillCss,
              borderRadius: fillRadiusCss,
              '--yp-progress-duration': durationSec,
            }"
          >
            <span
              v-if="showInfo && textInside"
              class="yp-progress__text yp-progress__text--inside"
              :class="{ 'yp-progress__text--inside-center': typeResolved === 'plump' }"
            >
              <slot :percent="pct">{{ infoText }}</slot>
            </span>
          </div>
        </div>
      </div>
      <span v-if="showInfo && !textInside" class="yp-progress__text">
        <slot :percent="pct">
          <svg
            v-if="statusIcon"
            class="yp-progress__icon"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <path
              :d="statusIcon"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <template v-else>{{ infoText }}</template>
        </slot>
      </span>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, type CSSProperties } from 'vue'
import {
  PROGRESS_STATUS_ICON,
  formatProgressText,
  progressClassName,
  resolveProgressClassName,
  resolveProgressFillColor,
  resolveProgressGapDegree,
  resolveProgressGapPlacement,
  resolveProgressIndeterminate,
  resolveProgressPercent,
  resolveProgressShowInfo,
  resolveProgressSize,
  resolveProgressStatus,
  resolveProgressSteps,
  resolveProgressStrokeColor,
  resolveProgressStrokeLinecap,
  resolveProgressStrokeWidth,
  resolveProgressSuccessColor,
  resolveProgressSuccessPercent,
  resolveProgressTextInside,
  resolveProgressTrailColor,
  resolveProgressType,
  resolveProgressWidth,
  type ProgressBaseProps,
  type ProgressColorInput,
  type ProgressGapPlacement,
  type ProgressSizeInput,
  type ProgressStatusInput,
  type ProgressStrokeLinecap,
  type ProgressTypeInput,
} from 'yp-shared'

defineOptions({ name: 'YpProgress' })

const props = withDefaults(
  defineProps<
    ProgressBaseProps & {
      percent?: number
      percentage?: number
      type?: ProgressTypeInput
      theme?: ProgressTypeInput
      status?: ProgressStatusInput
      size?: ProgressSizeInput
      strokeColor?: ProgressColorInput
      color?: ProgressColorInput
      strokeLinecap?: ProgressStrokeLinecap
      gapPlacement?: ProgressGapPlacement
      gapPosition?: ProgressGapPlacement
    }
  >(),
  {
    percent: undefined,
    percentage: undefined,
    type: undefined,
    theme: undefined,
    status: undefined,
    showInfo: undefined,
    showText: undefined,
    showIndicator: undefined,
    label: undefined,
    size: undefined,
    strokeWidth: undefined,
    strokeColor: undefined,
    color: undefined,
    trailColor: undefined,
    railColor: undefined,
    trackColor: undefined,
    strokeLinecap: undefined,
    width: undefined,
    textInside: undefined,
    indicatorPosition: undefined,
    indicatorPlacement: undefined,
    unit: undefined,
    indeterminate: undefined,
    processing: undefined,
    striped: false,
    stripedFlow: false,
    duration: 3,
    gapDegree: undefined,
    gapOffsetDegree: undefined,
    gapPlacement: undefined,
    gapPosition: undefined,
    success: undefined,
    steps: undefined,
    borderRadius: undefined,
    fillBorderRadius: undefined,
    className: undefined,
    customClass: undefined,
  },
)

const pct = computed(() => resolveProgressPercent(props))
const typeResolved = computed(() => resolveProgressType(props))
const status = computed(() => resolveProgressStatus(props, pct.value))
const sizeToken = computed(() => resolveProgressSize(props.size))
const showInfo = computed(() => resolveProgressShowInfo(props))
const textInside = computed(() => resolveProgressTextInside(props))
const indeterminate = computed(() => resolveProgressIndeterminate(props))
const stroke = computed(() => resolveProgressStrokeWidth(props))
const linecap = computed(() => resolveProgressStrokeLinecap(props.strokeLinecap))
const fillCss = computed(() =>
  resolveProgressFillColor(resolveProgressStrokeColor(props), pct.value, status.value),
)
const trail = computed(
  () => resolveProgressTrailColor(props) || 'var(--yp-color-fill-secondary, var(--yp-color-bg-subtle))',
)
const successPct = computed(() => resolveProgressSuccessPercent(props))
const successColor = computed(
  () => resolveProgressSuccessColor(props) || 'var(--yp-color-success)',
)
const stepsInfo = computed(() => resolveProgressSteps(props.steps))
const activeSteps = computed(() => {
  if (!stepsInfo.value) return 0
  return Math.round((pct.value / 100) * stepsInfo.value.count)
})
const infoText = computed(() => formatProgressText(props, pct.value, successPct.value))
const statusIcon = computed(() => {
  if (status.value === 'success' && pct.value >= 100) return PROGRESS_STATUS_ICON.success
  if (status.value === 'exception') return PROGRESS_STATUS_ICON.exception
  return ''
})
const isCircle = computed(
  () => typeResolved.value === 'circle' || typeResolved.value === 'dashboard',
)
const ring = computed(() => resolveProgressWidth(props))
const cx = computed(() => ring.value / 2)
const cy = computed(() => ring.value / 2)
const radius = computed(() => (ring.value - stroke.value) / 2)
const circ = computed(() => 2 * Math.PI * radius.value)
const gapDegree = computed(() => resolveProgressGapDegree(props))
const gapPlacement = computed(() => resolveProgressGapPlacement(props))
const trailDash = computed(() => {
  if (gapDegree.value <= 0) return `${circ.value} ${circ.value}`
  const gapLen = (gapDegree.value / 360) * circ.value
  return `${circ.value - gapLen} ${circ.value}`
})
const offset = computed(() => {
  const available =
    gapDegree.value > 0 ? circ.value * (1 - gapDegree.value / 360) : circ.value
  return available - (pct.value / 100) * available
})
const successOffset = computed(() => {
  const available =
    gapDegree.value > 0 ? circ.value * (1 - gapDegree.value / 360) : circ.value
  return available - (successPct.value / 100) * available
})
const fillStroke = computed(() => {
  const c = fillCss.value
  // SVG stroke 不支持 gradient 字符串时回退主色
  if (c.startsWith('linear-gradient') || c.startsWith('var(')) return c
  return c
})
const svgRotateStyle = computed((): CSSProperties => {
  const base = -90
  const extra = Number(props.gapOffsetDegree) || 0
  const map: Record<string, number> = {
    top: 0,
    bottom: 180,
    left: -90,
    right: 90,
    start: -90,
    end: 90,
  }
  const place = map[gapPlacement.value] ?? 180
  return { transform: `rotate(${base + place + extra}deg)` }
})
const durationSec = computed(() => `${props.duration ?? 3}s`)
const radiusCss = computed(() =>
  props.borderRadius != null ? String(props.borderRadius) : undefined,
)
const fillRadiusCss = computed(() =>
  props.fillBorderRadius != null
    ? String(props.fillBorderRadius)
    : props.borderRadius != null
      ? String(props.borderRadius)
      : undefined,
)

const rootClass = computed(() =>
  progressClassName(
    {
      type: typeResolved.value,
      status: status.value,
      size: sizeToken.value,
      textInside: textInside.value,
      indeterminate: indeterminate.value,
      striped: props.striped,
      stripedFlow: props.stripedFlow,
      steps: Boolean(stepsInfo.value),
    },
    resolveProgressClassName(props),
  ),
)

const rootStyle = computed((): CSSProperties => ({
  '--yp-progress-stroke': `${stroke.value}px`,
  '--yp-progress-fill': fillCss.value,
  '--yp-progress-trail': trail.value,
  '--yp-progress-duration': durationSec.value,
  ...(radiusCss.value ? { '--yp-progress-radius': radiusCss.value } : {}),
  ...(fillRadiusCss.value ? { '--yp-progress-fill-radius': fillRadiusCss.value } : {}),
}))
</script>
