<template>
  <YpWatermark content="YP Internal">
    <div class="box">内容区域</div>
  </YpWatermark>
</template>
<style scoped>
.box {
  height: 160px;
  padding: 16px;
  color: var(--yp-color-text-secondary, #5c6778);
  background: color-mix(in srgb, var(--yp-color-primary, #0052d9) 4%, #fff);
  border-radius: 8px;
}
</style>
