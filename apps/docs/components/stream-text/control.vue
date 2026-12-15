<template>
  <div class="demo-col">
    <p class="demo-stream-text">
      <YpStreamText
        ref="streamRef"
        :content="text"
        :active="false"
        :speed="35"
      />
    </p>
    <div class="demo-row">
      <YpButton size="sm" @click="onStart">开始</YpButton>
      <YpButton size="sm" @click="onPause">暂停</YpButton>
      <YpButton size="sm" @click="onResume">继续</YpButton>
      <YpButton size="sm" @click="onSkip">跳过</YpButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const text = '支持 start / pause / resume / skip，便于对接真实流式接口。'

type StreamExpose = {
  start: () => void
  pause: () => void
  resume: () => void
  skip: () => void
}

const streamRef = ref<StreamExpose | null>(null)

function onStart() {
  streamRef.value?.start()
}
function onPause() {
  streamRef.value?.pause()
}
function onResume() {
  streamRef.value?.resume()
}
function onSkip() {
  streamRef.value?.skip()
}
</script>

<style scoped>
.demo-stream-text {
  max-width: 400px;
  min-height: 1.65em;
  margin: 0 0 12px;
  line-height: 1.65;
}
</style>