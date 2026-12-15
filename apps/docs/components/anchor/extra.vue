<script setup lang="ts">
import { ref } from "vue";
const box = ref<HTMLElement | null>(null);
function getContainer() {
  return box.value;
}
const items = [
  { key: "e1", href: "#anchor-e1", title: "模块 A" },
  { key: "e2", href: "#anchor-e2", title: "模块 B" },
  { key: "e3", href: "#anchor-e3", title: "模块 C" },
];
</script>

<template>
  <div class="demo-anchor-affix">
    <div ref="box" class="scroll">
      <YpAnchor
        affix
        :offset-top="8"
        type="block"
        show-background
        :items="items"
        :container="getContainer"
        :target-offset="12"
        class="side"
      />
      <div class="content">
        <section id="anchor-e1" class="block">模块 A（吸顶 + block）</section>
        <section id="anchor-e2" class="block">模块 B</section>
        <section id="anchor-e3" class="block">模块 C</section>
      </div>
    </div>
  </div>
</template>
<style scoped>
.scroll {
  position: relative;
  height: 260px;
  overflow: auto;
  overscroll-behavior: contain;
  border: 1px solid var(--yp-color-border, #d9d9d9);
  border-radius: 6px;
  padding: 12px;
}
.side {
  float: right;
  width: 120px;
  margin: 0 0 12px 16px;
}
.content {
  overflow: hidden;
}
.block {
  min-height: 180px;
  margin-bottom: 12px;
  padding: 16px;
  background: var(--yp-color-fill-quaternary, #fafafa);
  border-radius: 6px;
  font-size: 14px;
  color: var(--yp-color-text-secondary, #666);
}
</style>
