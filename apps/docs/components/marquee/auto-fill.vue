<script setup lang="ts">
const text = "自动铺满 · Auto Fill";
</script>

<template>
  <YpMarquee :speed="40" auto-fill>
    <span class="chip">{{ text }}</span>
  </YpMarquee>
</template>
<style scoped>
.chip {
  display: inline-flex;
  align-items: center;
  height: 28px;
  padding: 0 12px;
  margin-right: 12px;
  border-radius: 999px;
  background: var(--yp-color-fill-secondary, #f5f5f5);
  color: var(--yp-color-text);
  font-size: 13px;
}
</style>
