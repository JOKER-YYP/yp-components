<template>
  <YpWatermark
    image="https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg"
    :width="120"
    :height="32"
    content="YP UI"
    :gap="[140, 100]"
  >
    <div class="box">图片水印（加载失败时回退文字）</div>
  </YpWatermark>
</template>
<style scoped>
.box {
  height: 180px;
  padding: 16px;
  color: var(--yp-color-text-secondary, #5c6778);
  background: #f8fafc;
  border-radius: 8px;
}
</style>
