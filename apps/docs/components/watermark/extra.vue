<template>
  <YpWatermark
    :content="['YP UI', '机密文档']"
    :gap="[100, 100]"
    :font="{ fontSize: 14, color: 'rgba(0, 82, 217, 0.15)' }"
  >
    <div class="box" />
  </YpWatermark>
</template>
<style scoped>
.box {
  height: 160px;
  border-radius: 8px;
  background: #f8fafc;
}
</style>
