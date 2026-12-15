<template>
  <Teleport v-if="fullscreen" to="body">
    <div
      v-if="delayedSpinning"
      :class="rootClass"
      :style="rootStyle"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div class="yp-spin__container">
        <slot v-if="showIndicator" name="indicator">
          <slot name="icon">
            <div v-if="isCustomIndicator" class="yp-spin__indicator yp-spin__indicator--custom">
              <component :is="indicator" v-if="isComponentIndicator" />
              <template v-else>{{ indicator }}</template>
            </div>
            <SpinIndicator v-else :percent="resolvedPercent" />
          </slot>
        </slot>
        <div v-if="tipText || $slots.tip || $slots.description" class="yp-spin__tip">
          <slot name="tip">
            <slot name="description">{{ tipText }}</slot>
          </slot>
        </div>
      </div>
    </div>
  </Teleport>
  <div
    v-else-if="!fullscreen"
    :class="rootClass"
    :style="rootStyle"
    role="status"
    :aria-busy="delayedSpinning || undefined"
    :aria-live="delayedSpinning ? 'polite' : undefined"
  >
    <div
      v-if="hasDefaultSlot"
      :class="['yp-spin__content', contentClassName, delayedSpinning && 'yp-spin__blur']"
    >
      <slot />
    </div>
    <template v-if="delayedSpinning">
      <div
        v-if="hasDefaultSlot"
        :class="['yp-spin__mask', !overlayVisible && 'yp-spin__mask--transparent']"
        :style="overlayVisible ? maskStyle : undefined"
      />
      <div class="yp-spin__container">
        <slot v-if="showIndicator" name="indicator">
          <slot name="icon">
            <div v-if="isCustomIndicator" class="yp-spin__indicator yp-spin__indicator--custom">
              <component :is="indicator" v-if="isComponentIndicator" />
              <template v-else>{{ indicator }}</template>
            </div>
            <SpinIndicator v-else :percent="resolvedPercent" />
          </slot>
        </slot>
        <div v-if="tipText || $slots.tip || $slots.description" class="yp-spin__tip">
          <slot name="tip">
            <slot name="description">{{ tipText }}</slot>
          </slot>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, ref, useSlots, watch } from 'vue'
import {
  resolveSpinBackground,
  resolveSpinClassName,
  resolveSpinContentClass,
  resolveSpinDelay,
  resolveSpinLock,
  resolveSpinPercent,
  resolveSpinShowIndicator,
  resolveSpinShowOverlay,
  resolveSpinSize,
  resolveSpinSpinning,
  resolveSpinTip,
  resolveSpinZIndex,
  spinClassName,
} from 'yp-shared'
import SpinIndicator from './SpinIndicator.vue'

defineOptions({ name: 'YpSpin' })

const props = defineProps({
  spinning: { type: Boolean, default: undefined },
  loading: { type: Boolean, default: undefined },
  show: { type: Boolean, default: undefined },
  delay: Number,
  size: [String, Number],
  tip: String,
  text: String,
  description: String,
  fullscreen: Boolean,
  lock: { type: Boolean, default: undefined },
  preventScrollThrough: { type: Boolean, default: undefined },
  showOverlay: { type: Boolean, default: undefined },
  background: String,
  inheritColor: Boolean,
  indicator: { type: [Boolean, Object, Function, String], default: true },
  wrapperClassName: String,
  contentClass: String,
  className: String,
  customClass: String,
  zIndex: Number,
  percent: [Number, String],
})

const slots = useSlots()
const delayedSpinning = ref(false)
let delayTimer
let locked = false

const spinningWanted = computed(() =>
  resolveSpinSpinning({
    spinning: props.spinning,
    loading: props.loading,
    show: props.show,
  }),
)

const tipText = computed(() =>
  resolveSpinTip({ tip: props.tip, text: props.text, description: props.description }),
)
const sizeResolved = computed(() => resolveSpinSize(props.size))
const showIndicator = computed(() => resolveSpinShowIndicator(props.indicator))
const isCustomIndicator = computed(
  () => props.indicator !== true && props.indicator !== false && props.indicator != null,
)
const isComponentIndicator = computed(() => {
  const ind = props.indicator
  return isCustomIndicator.value && (typeof ind === 'object' || typeof ind === 'function')
})
const overlayVisible = computed(() => resolveSpinShowOverlay(props.showOverlay))
const maskBg = computed(() => resolveSpinBackground(props.background))
const lockEnabled = computed(() =>
  resolveSpinLock({ lock: props.lock, preventScrollThrough: props.preventScrollThrough }),
)
const resolvedPercent = computed(() =>
  resolveSpinPercent(props.percent === 'auto' ? 'auto' : props.percent),
)
const extraClass = computed(() =>
  resolveSpinClassName({
    className: props.className,
    customClass: props.customClass,
    wrapperClassName: props.wrapperClassName,
  }),
)
const contentClassName = computed(() =>
  resolveSpinContentClass({
    contentClass: props.contentClass,
    wrapperClassName: props.wrapperClassName,
  }),
)
const hasDefaultSlot = computed(() => Boolean(slots.default))

const rootClass = computed(() =>
  spinClassName(
    {
      spinning: delayedSpinning.value,
      // 仅在实际展示时挂 fullscreen，避免未 spinning 时固定蒙层盖住整页
      fullscreen: props.fullscreen && delayedSpinning.value,
      size: sizeResolved.value.token,
      inheritColor: props.inheritColor,
      hasChildren: hasDefaultSlot.value,
      nested: hasDefaultSlot.value && delayedSpinning.value,
    },
    extraClass.value,
  ),
)

const rootStyle = computed(() => {
  const style = {}
  if (sizeResolved.value.px != null) {
    style['--yp-spin-size'] = `${sizeResolved.value.px}px`
    style['--yp-spin-border'] = `${Math.max(2, Math.round(sizeResolved.value.px / 10))}px`
  }
  const z = resolveSpinZIndex(props.zIndex)
  if (props.fullscreen && z != null) {
    style['--yp-spin-z-index'] = String(z)
    style.zIndex = z
  }
  if (props.fullscreen && maskBg.value) {
    style['--yp-spin-mask-bg'] = maskBg.value
    style.background = maskBg.value
  }
  return style
})

const maskStyle = computed(() => {
  if (!maskBg.value) return undefined
  return { background: maskBg.value }
})

function clearDelayTimer() {
  if (delayTimer != null) {
    clearTimeout(delayTimer)
    delayTimer = undefined
  }
}

function setBodyLock(on) {
  if (typeof document === 'undefined') return
  if (on && !locked) {
    document.body.style.overflow = 'hidden'
    locked = true
  } else if (!on && locked) {
    document.body.style.overflow = ''
    locked = false
  }
}

watch(
  [spinningWanted, () => props.delay],
  ([wanted]) => {
    clearDelayTimer()
    const delay = resolveSpinDelay(props.delay)
    if (!wanted) {
      delayedSpinning.value = false
      if (props.fullscreen) setBodyLock(false)
      return
    }
    if (delay <= 0) {
      delayedSpinning.value = true
      if (props.fullscreen && lockEnabled.value) setBodyLock(true)
      return
    }
    delayTimer = setTimeout(() => {
      delayedSpinning.value = true
      if (props.fullscreen && lockEnabled.value) setBodyLock(true)
    }, delay)
  },
  { immediate: true },
)

watch(
  [delayedSpinning, lockEnabled, () => props.fullscreen],
  ([spinning, lock, fullscreen]) => {
    setBodyLock(Boolean(spinning && fullscreen && lock))
  },
)

onBeforeUnmount(() => {
  clearDelayTimer()
  setBodyLock(false)
})
</script>
