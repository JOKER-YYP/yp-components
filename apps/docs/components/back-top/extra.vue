<script setup lang="ts">
import { ref } from "vue";
const box = ref<HTMLElement | null>(null);
function getContainer() {
  return box.value;
}
</script>

<template>
  <div class="demo-back-top-pos">
    <p class="hint">自定义文案与主题；滚动演示区后出现。</p>
    <div class="wrap">
      <div ref="box" class="scroll-box">
        <p v-for="n in 20" :key="n" class="line">滚动内容 {{ n }}</p>
      </div>
      <YpBackTop
        :container="getContainer"
        :visibility-height="40"
        :right="16"
        :bottom="16"
        theme="primary"
        :to="false"
      >
        TOP
      </YpBackTop>
    </div>
  </div>
</template>
<style scoped>
.hint {
  margin: 0 0 12px;
  color: var(--yp-color-text-secondary, #666);
  font-size: 14px;
}
.wrap {
  position: relative;
  height: 220px;
}
.scroll-box {
  height: 100%;
  overflow: auto;
  border: 1px solid var(--yp-color-border, #d9d9d9);
  border-radius: 6px;
  padding: 12px;
  background: var(--yp-color-fill-quaternary, #fafafa);
}
.line {
  margin: 10px 0;
  font-size: 13px;
  color: var(--yp-color-text-secondary, #666);
}
.wrap :deep(.yp-back-top) {
  position: absolute !important;
  z-index: 20;
}
</style>
