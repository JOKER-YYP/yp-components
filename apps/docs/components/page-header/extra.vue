<script setup lang="ts">
function onBack() {}
</script>

<template>
  <YpPageHeader
    class="demo-ph"
    title="订单详情"
    sub-title="No. 123456"
    back
    @back="onBack"
  >
    <template #extra>
      <YpButton size="small">操作</YpButton>
      <YpButton size="small" type="primary">主要操作</YpButton>
    </template>
  </YpPageHeader>
</template>
<style scoped>
.demo-ph {
  border: 1px solid var(--yp-color-border, #f0f0f0);
  border-radius: 6px;
}
</style>
