<script setup lang="ts">
const text =
  "欢迎使用 YP 组件库 · Marquee 跑马灯支持多方向滚动、自动铺满与悬停暂停";
</script>

<template>
  <YpMarquee :speed="60">
    <span class="item">{{ text }}</span>
  </YpMarquee>
</template>
<style scoped>
.item {
  padding-right: 48px;
  color: var(--yp-color-text);
}
</style>
