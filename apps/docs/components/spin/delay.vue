<template>
  <YpSpin :spinning="loading" :delay="500">
    <div class="box">{{ statusText }}</div>
  </YpSpin>
  <div class="demo-row">
    <YpButton @click="shortReq">短请求 300ms（不出现加载）</YpButton>
    <YpButton type="primary" @click="longReq"
      >长请求 1500ms（延迟后出现）</YpButton
    >
  </div>
</template>
<script setup lang="ts">
import { computed, ref } from 'vue'

const loading = ref(false)
const mode = ref<'idle' | 'short' | 'long'>('idle')
const statusText = computed(() => {
  if (!loading.value) return '点击下方按钮模拟请求'
  if (mode.value === 'short')
return '短请求中（通常看不到 Spin）…'
  return '长请求中，500ms 后出现 Spin…'
})

function run(ms: number, next: 'short' | 'long') {
  mode.value = next
  loading.value = true
  setTimeout(() => {
    loading.value = false
    mode.value = 'idle'
  }, ms)
}

function shortReq() {
  run(300, 'short')
}

function longReq() {
  run(1500, 'long')
}
</script>
<style scoped>
.box {
  padding: 40px 24px;
  border: 1px dashed var(--yp-color-border);
  border-radius: 8px;
}
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 12px;
}
</style>
