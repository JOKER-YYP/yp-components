<script setup lang="ts">
import { ref } from "vue";
const box = ref<HTMLElement | null>(null);
/** 必须返回 HTMLElement；模板里  => box 会拿到 Ref / 首屏 null */
function getContainer() {
  return box.value;
}
</script>

<template>
  <div ref="box" class="affix-scroll">
    <div class="affix-scroll__inner">
      <YpAffix :offset-top="12" :container="getContainer" :z-index="10">
        <YpButton type="primary">固定在滚动容器顶部</YpButton>
      </YpAffix>
      <p v-for="n in 12" :key="n" class="line">滚动内容 {{ n }}</p>
    </div>
  </div>
</template>
<style scoped>
.affix-scroll {
  position: relative;
  height: 220px;
  overflow: auto;
  border: 1px solid var(--yp-color-border, #d9d9d9);
  border-radius: 6px;
  background: var(--yp-color-fill-quaternary, #fafafa);
}
.affix-scroll__inner {
  min-height: 480px;
  padding: 12px;
}
.line {
  margin: 12px 0;
  color: var(--yp-color-text-secondary, #666);
  font-size: 13px;
}
</style>
