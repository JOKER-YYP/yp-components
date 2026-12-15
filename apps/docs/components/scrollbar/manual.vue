<script setup lang="ts">
import { ref } from 'vue'

const barRef = ref<{
  setScrollTop: (n: number, behavior?: ScrollBehavior) => void; scrollTo: (options: ScrollToOptions) => void
} | null>(null)
const top = ref(0)

function onScroll(payload: { scrollTop: number }) {
  top.value = Math.round(payload.scrollTop)
}

function jump(n: number) {
  barRef.value?.scrollTo({ top: n, behavior: 'smooth' })
}
</script>

<template>
  <div class="sb-manual">
    <div class="sb-manual__actions">
      <YpButton size="small" @click="jump(0)">顶部</YpButton>
      <YpButton size="small" @click="jump(120)">滚动到 120</YpButton>
      <YpButton size="small" @click="jump(400)">滚动到 400</YpButton>
      <span class="hint">scrollTop: {{ top }}</span>
    </div>
    <YpScrollbar ref="barRef" height="180px" always @scroll="onScroll">
      <p v-for="i in 24" :key="i" class="sb-item">行 {{ i }}</p>
    </YpScrollbar>
  </div>
</template>
<style scoped>
.sb-manual {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.sb-manual__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}
.hint {
  font-size: 13px;
  color: var(--yp-color-text-secondary, #666);
}
.sb-item {
  margin: 8px 12px;
  padding: 10px 12px;
  border-radius: 6px;
  background: color-mix(
    in srgb,
    var(--yp-color-primary, #1677ff) 10%,
    transparent
  );
  color: var(--yp-color-primary, #1677ff);
}
</style>
