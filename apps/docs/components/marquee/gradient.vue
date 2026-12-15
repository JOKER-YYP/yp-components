<script setup lang="ts">
const text =
  "开启 gradient 后两端淡出，适合嵌在浅色卡片或公告条中 · React-fast-marquee 同款体验";
</script>

<template>
  <div class="wrap">
    <YpMarquee :speed="55" gradient :gradient-width="80">
      <span class="item">{{ text }}</span>
    </YpMarquee>
  </div>
</template>
<style scoped>
.wrap {
  padding: 12px 0;
  background: var(--yp-color-bg, #fff);
  border: 1px solid var(--yp-color-border, #e5e5e5);
  border-radius: 8px;
}
.item {
  padding-right: 48px;
}
</style>
