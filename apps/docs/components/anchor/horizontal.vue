<script setup lang="ts">
import { ref } from "vue";
const box = ref<HTMLElement | null>(null);
function getContainer() {
  return box.value;
}
const items = [
  { key: "h1", href: "#anchor-h1", title: "概览" },
  { key: "h2", href: "#anchor-h2", title: "特性" },
  { key: "h3", href: "#anchor-h3", title: "案例" },
];
</script>

<template>
  <div class="demo-anchor-h">
    <YpAnchor
      direction="horizontal"
      type="underline"
      :items="items"
      :container="getContainer"
      :target-offset="8"
    />
    <div ref="box" class="scroll">
      <section id="anchor-h1" class="block">概览内容</section>
      <section id="anchor-h2" class="block">特性内容</section>
      <section id="anchor-h3" class="block">案例内容</section>
    </div>
  </div>
</template>
<style scoped>
.demo-anchor-h {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.scroll {
  height: 200px;
  overflow: auto;
  overscroll-behavior: contain;
  border: 1px solid var(--yp-color-border, #d9d9d9);
  border-radius: 6px;
}
.block {
  min-height: 160px;
  padding: 16px;
  border-bottom: 1px dashed var(--yp-color-border, #e5e6eb);
  font-size: 14px;
  color: var(--yp-color-text-secondary, #666);
}
</style>
