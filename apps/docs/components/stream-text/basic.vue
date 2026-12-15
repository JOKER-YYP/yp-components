<template>
  <div class="demo-col">
    <p class="demo-stream-text">
      <YpStreamText ref="streamRef" :content="text" :speed="40" />
    </p>
    <YpButton size="sm" @click="replay">重新播放</YpButton>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const text =
  'YpStreamText 按固定间隔逐字展示内容，适合 AI 回复、引导语等场景。'

const streamRef = ref<{ restart: () => void } | null>(null)

function replay() {
  streamRef.value?.restart()
}
</script>

<style scoped>
.demo-stream-text {
  max-width: 420px;
  margin: 0 0 12px;
  line-height: 1.65;
}
</style>