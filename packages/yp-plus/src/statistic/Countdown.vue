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

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import {
  formatCountdown,
  resolveStatisticTargetMs,
  resolveStatisticTitle,
  statisticCountdownClassName,
} from 'yp-shared'

defineOptions({ name: 'YpStatisticCountdown' })

const props = withDefaults(
  defineProps<{
    title?: string
    label?: string
    value?: number | string | Date
    format?: string
    prefix?: string
    suffix?: string
    valueStyle?: string | Record<string, string | number>
  }>(),
  {
    format: 'HH:mm:ss',
  },
)

const emit = defineEmits<{
  change: [remainMs: number]
  finish: []
}>()

const resolvedTitle = computed(() => resolveStatisticTitle(props))
const remainMs = ref(0)
const finished = ref(false)
let timer = 0

function tick() {
  const target = resolveStatisticTargetMs(props.value)
  if (target == null) {
    remainMs.value = 0
    return
  }
  const next = Math.max(0, target - Date.now())
  remainMs.value = next
  emit('change', next)
  if (next <= 0 && !finished.value) {
    finished.value = true
    emit('finish')
    stop()
  }
}

function stop() {
  if (timer) {
    window.clearInterval(timer)
    timer = 0
  }
}

function start() {
  stop()
  finished.value = false
  tick()
  timer = window.setInterval(tick, 1000)
}

watch(
  () => props.value,
  () => start(),
)

onMounted(start)
onBeforeUnmount(stop)

const display = computed(() => formatCountdown(remainMs.value, props.format))
const rootClass = computed(() => statisticCountdownClassName())

defineExpose({
  displayValue: display,
})
</script>
