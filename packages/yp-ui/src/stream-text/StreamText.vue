<template>
  <span :class="rootClass">
    <span class="yp-stream-text__body">{{ visible }}</span>
    <span
      v-if="showCursor"
      class="yp-stream-text__cursor"
      aria-hidden="true"
    >{{ cursorChar }}</span>
  </span>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import {
  resolveStreamTextActive,
  resolveStreamTextChunk,
  resolveStreamTextContent,
  resolveStreamTextCursor,
  resolveStreamTextInstant,
  resolveStreamTextPlaying,
  resolveStreamTextResumeIndex,
  resolveStreamTextSpeed,
  sliceStreamTextVisible,
  streamTextClassName,
  type StreamTextCursor,
} from 'yp-shared'

defineOptions({ name: 'YpStreamText' })

const props = withDefaults(
  defineProps<{
    content?: string
    text?: string
    chunk?: number
    chunkSize?: number
    speed?: number
    interval?: number
    cursor?: StreamTextCursor
    active?: boolean
    instant?: boolean
    playing?: boolean
    block?: boolean
  }>(),
  {
    content: undefined,
    text: undefined,
    chunk: undefined,
    chunkSize: undefined,
    speed: undefined,
    interval: undefined,
    cursor: true,
    active: true,
    instant: false,
    playing: undefined,
    block: false,
  },
)

const emit = defineEmits<{
  start: []
  typing: [index: number]
  finish: []
}>()

const fullText = computed(() => resolveStreamTextContent(props))
const chunk = computed(() => resolveStreamTextChunk(props))
const speed = computed(() => resolveStreamTextSpeed(props))
const cursorOpt = computed(() => resolveStreamTextCursor(props))
const active = computed(() => resolveStreamTextActive(props))
const instant = computed(() => resolveStreamTextInstant(props))
const playing = computed(() => resolveStreamTextPlaying(props))

const index = ref(0)
const typing = ref(false)
let timer = 0
let lastFull = ''

const visible = computed(() => sliceStreamTextVisible(fullText.value, index.value))
const showCursor = computed(
  () => cursorOpt.value.show && typing.value && index.value < fullText.value.length,
)
const cursorChar = computed(() => cursorOpt.value.char)

const rootClass = computed(() =>
  streamTextClassName({
    typing: typing.value,
    block: props.block,
  }),
)

function clearTimer() {
  if (timer) {
    window.clearTimeout(timer)
    timer = 0
  }
}

function applyInstant() {
  clearTimer()
  typing.value = false
  index.value = fullText.value.length
}

function scheduleStep() {
  clearTimer()
  if (!playing.value || instant.value) return
  if (index.value >= fullText.value.length) {
    typing.value = false
    emit('finish')
    return
  }
  timer = window.setTimeout(() => {
    index.value = Math.min(fullText.value.length, index.value + chunk.value)
    emit('typing', index.value)
    if (index.value >= fullText.value.length) {
      typing.value = false
      emit('finish')
      return
    }
    scheduleStep()
  }, speed.value)
}

function start() {
  if (instant.value) {
    applyInstant()
    return
  }
  if (index.value >= fullText.value.length) {
    index.value = 0
  }
  typing.value = true
  emit('start')
  scheduleStep()
}

function pause() {
  clearTimer()
  typing.value = false
}

function resume() {
  if (instant.value || index.value >= fullText.value.length) return
  typing.value = true
  scheduleStep()
}

function skip() {
  applyInstant()
  emit('finish')
}

function restart() {
  clearTimer()
  index.value = 0
  lastFull = fullText.value
  typing.value = false
  if (instant.value) {
    applyInstant()
    return
  }
  if (active.value) start()
}

function syncFromContentChange() {
  const next = fullText.value
  const resume = resolveStreamTextResumeIndex(lastFull, index.value, next)
  index.value = Math.min(index.value, resume)
  if (index.value > next.length) index.value = next.length
  lastFull = next
  if (instant.value) {
    applyInstant()
    return
  }
  if (!active.value) return
  if (index.value < next.length && playing.value) start()
  else if (index.value >= next.length) {
    typing.value = false
  }
}

onMounted(() => {
  lastFull = fullText.value
  if (instant.value) applyInstant()
  else if (active.value) start()
  else index.value = 0
})

watch(fullText, () => syncFromContentChange())

watch(instant, (v) => {
  if (v) applyInstant()
  else if (active.value) start()
})

watch(active, (v) => {
  if (!v) pause()
  else if (!instant.value) start()
})

watch(playing, (v) => {
  if (!v) pause()
  else resume()
})

watch([chunk, speed], () => {
  if (typing.value) scheduleStep()
})

onUnmounted(clearTimer)

defineExpose({
  start,
  pause,
  resume,
  skip,
  restart,
})
</script>