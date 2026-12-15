<template>
  <div class="demo-col">
    <div class="demo-stream-box">
      <YpStreamText :content="text" block :speed="25" :chunk="2" />
    </div>
    <YpButton size="sm" variant="primary" :disabled="done" @click="tick">
      模拟 SSE 追加
    </YpButton>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'

const chunks = [
  '正在连接模型…',
  '正在连接模型…已收到首包。',
  '正在连接模型…已收到首包。分析结果如下：',
  '正在连接模型…已收到首包。分析结果如下：近 7 日短视频完播率略升，建议继续观察。',
]

const step = ref(0)
const text = computed(() => chunks[Math.min(step.value, chunks.length - 1)] ?? '')
const done = computed(() => step.value >= chunks.length - 1)

function tick() {
  if (done.value) return
  step.value += 1
}
</script>

<style scoped>
.demo-stream-box {
  max-width: 480px;
  min-height: 4.5em;
  margin-bottom: 12px;
  padding: 12px 14px;
  border-radius: 10px;
  border: 1px solid var(--yp-color-border, #e7e7e7);
  background: var(--yp-color-fill-secondary, #fafafa);
  line-height: 1.65;
}
</style>