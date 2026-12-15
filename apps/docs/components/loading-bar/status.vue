<template>
  <div class="demo-stack">
    <div class="demo-row">
      <span>loading</span>
      <YpLoadingBar status="loading" :percent="60" keep-mounted />
    </div>
    <div class="demo-row">
      <span>success</span> <YpLoadingBar status="success" keep-mounted />
    </div>
    <div class="demo-row">
      <span>error</span> <YpLoadingBar status="error" keep-mounted />
    </div>
  </div>
</template>
<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.demo-row {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.demo-row span {
  color: var(--yp-color-text-secondary, #86909c);
  font-size: 13px;
}
.demo-row :deep(.yp-loading-bar) {
  position: relative;
  opacity: 1;
}
</style>
