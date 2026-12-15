<template>
  <YpScrollbar height="200px">
    <p v-for="i in 20" :key="i" class="sb-item">滚动内容 {{ i }}</p>
  </YpScrollbar>
</template>
<style scoped>
.sb-item {
  margin: 8px 12px;
  padding: 10px 12px;
  border-radius: 6px;
  background: color-mix(
    in srgb,
    var(--yp-color-primary, #1677ff) 10%,
    transparent
  );
  color: var(--yp-color-primary, #1677ff);
}
</style>
