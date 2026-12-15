<template>
  <YpScrollbar>
    <div class="sb-row">
      <p v-for="i in 24" :key="i" class="sb-chip">项 {{ i }}</p>
    </div>
  </YpScrollbar>
</template>
<style scoped>
.sb-row {
  display: flex;
  width: max-content;
  padding: 8px 0;
}
.sb-chip {
  flex-shrink: 0;
  width: 96px;
  margin: 0 8px;
  padding: 12px 0;
  text-align: center;
  border-radius: 6px;
  background: color-mix(
    in srgb,
    var(--yp-color-error, #ff4d4f) 12%,
    transparent
  );
  color: var(--yp-color-error, #ff4d4f);
}
</style>
