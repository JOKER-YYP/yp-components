<script setup lang="ts">
import { ref } from "vue";
const box = ref<HTMLElement | null>(null);
/** 必须返回 HTMLElement；模板里  => box 会拿到 Ref */
function getContainer() {
  return box.value;
}
</script>

<template>
  <div class="demo-back-top">
    <p class="hint">在下方区域内向下滚动，右下角会出现回到顶部按钮。</p>
    <div class="wrap">
      <div ref="box" class="scroll-box">
        <p v-for="n in 24" :key="n" class="line">滚动内容 {{ n }}</p>
      </div>
      <YpBackTop
        :container="getContainer"
        :visibility-height="40"
        :right="16"
        :bottom="16"
        :to="false"
      />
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
  height: 240px;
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
