<script setup lang="ts">
import { ref } from "vue";
const box = ref<HTMLElement | null>(null);
function getContainer() {
  return box.value;
}
const items = [
  { key: "n1", href: "#anchor-n1", title: "一级 · 介绍" },
  {
    key: "n2",
    href: "#anchor-n2",
    title: "一级 · 指南",
    children: [
      { key: "n2-1", href: "#anchor-n2-1", title: "安装" },
      { key: "n2-2", href: "#anchor-n2-2", title: "主题" },
    ],
  },
  { key: "n3", href: "#anchor-n3", title: "一级 · API" },
];
</script>

<template>
  <div class="demo-anchor">
    <YpAnchor
      class="demo-anchor__nav"
      :items="items"
      :container="getContainer"
      :target-offset="8"
      size="md"
    />
    <div ref="box" class="demo-anchor__scroll">
      <section id="anchor-n1" class="block">介绍</section>
      <section id="anchor-n2" class="block">指南</section>
      <section id="anchor-n2-1" class="block nested">安装步骤</section>
      <section id="anchor-n2-2" class="block nested">主题定制</section>
      <section id="anchor-n3" class="block">API 说明</section>
    </div>
  </div>
</template>
<style scoped>
.demo-anchor {
  display: flex;
  gap: 24px;
  align-items: flex-start;
}
.demo-anchor__nav {
  flex: 0 0 160px;
}
.demo-anchor__scroll {
  flex: 1;
  height: 240px;
  overflow: auto;
  overscroll-behavior: contain;
  border: 1px solid var(--yp-color-border, #d9d9d9);
  border-radius: 6px;
}
.block {
  min-height: 140px;
  padding: 16px;
  border-bottom: 1px dashed var(--yp-color-border, #e5e6eb);
  font-size: 14px;
  color: var(--yp-color-text-secondary, #666);
}
.block.nested {
  background: var(--yp-color-fill-quaternary, #fafafa);
}
</style>
