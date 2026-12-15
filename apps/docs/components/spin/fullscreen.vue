<template>
  <div class="demo-row">
    <YpButton type="primary" @click="openComponent">组件全屏</YpButton>
    <YpButton @click="openService">服务式 Spin.service</YpButton>
  </div>
  <YpSpin
    v-if="full"
    :spinning="true"
    fullscreen
    lock
    tip="全屏加载中..."
    background="rgba(255, 255, 255, 0.72)"
  />
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { createSpinService } from 'yp-plus'
const full = ref(false)
function openComponent() { full.value = true
setTimeout(() => { full.value = false }, 2000) }
function openService() { const inst = createSpinService({ tip: 'Loading', lock: true, background: 'rgba(255, 255, 255, 0.72)', }) 
setTimeout(() => inst.close(), 2000) }
</script>
<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
</style>
