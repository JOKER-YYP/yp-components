<template>
  <div class="demo-stack">
    <YpLoadingBar
      status="loading"
      :percent="40"
      keep-mounted
      style="position: relative"
    />
    <YpLoadingBar
      status="loading"
      :percent="70"
      color="#722ed1"
      keep-mounted
      style="position: relative"
    />
  </div>
</template>
<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding-top: 8px;
}
.demo-stack :deep(.yp-loading-bar) {
  position: relative;
  opacity: 1;
}
</style>
