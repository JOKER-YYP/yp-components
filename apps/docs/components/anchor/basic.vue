<script setup lang="ts">
import { ref } from "vue";
const box = ref<HTMLElement | null>(null);
function getContainer() {
  return box.value;
}
const items = [
  { key: "a1", href: "#anchor-basic-1", title: "产品概述" },
  { key: "a2", href: "#anchor-basic-2", title: "快速开始" },
  { key: "a3", href: "#anchor-basic-3", title: "进阶配置" },
  { key: "a4", href: "#anchor-basic-4", title: "常见问题" },
];
</script>

<template>
  <div class="demo-anchor">
    <YpAnchor
      class="demo-anchor__nav"
      :items="items"
      :container="getContainer"
      :target-offset="8"
      :bounds="10"
    />
    <div ref="box" class="demo-anchor__scroll">
      <section id="anchor-basic-1" class="block">
        产品概述：用于跳转到页面指定区域。
      </section>
      <section id="anchor-basic-2" class="block">
        快速开始：配置 items 即可生成目录。
      </section>
      <section id="anchor-basic-3" class="block">
        进阶配置：支持滚动容器、偏移与墨条。
      </section>
      <section id="anchor-basic-4" class="block">
        常见问题：点击链接平滑滚动并高亮当前项。
      </section>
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
  flex: 0 0 140px;
}
.demo-anchor__scroll {
  flex: 1;
  height: 260px;
  overflow: auto;
  overscroll-behavior: contain;
  border: 1px solid var(--yp-color-border, #d9d9d9);
  border-radius: 6px;
  background: var(--yp-color-fill-quaternary, #fafafa);
}
.block {
  min-height: 180px;
  padding: 16px;
  border-bottom: 1px dashed var(--yp-color-border, #e5e6eb);
  font-size: 14px;
  color: var(--yp-color-text-secondary, #666);
}
.block:last-child {
  border-bottom: 0;
}
</style>
