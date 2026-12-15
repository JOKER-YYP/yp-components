<template>
  <div class="demo-col">
    <YpAlert
      type="success"
      title="不可关闭"
      description="closable 默认 false"
    />
    <YpAlert
      type="info"
      title="可关闭"
      description="点击右侧关闭"
      closable
      @close="onClose"
    />
    <YpAlert
      type="warning"
      title="自定义关闭文案"
      close-text="知道了"
      closable
    />
    <YpAlert theme="error" title="TD closeBtn 文案" :close-btn="'关闭'" />
  </div>
</template>
<script setup lang="ts">
function onClose() {}
</script>
<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>
