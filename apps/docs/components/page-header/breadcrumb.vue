<script setup lang="ts">
function onBack() {}
</script>

<template>
  <YpPageHeader
    class="demo-ph"
    title="详情页"
    content="当前页面"
    back
    @back="onBack"
  >
    <template #breadcrumb>
      <nav class="crumbs" aria-label="breadcrumb">
        <span>首页</span> <span class="sep">/</span> <span>列表</span>
        <span class="sep">/</span> <span class="current">详情</span>
      </nav>
    </template>
    <template #extra> <YpButton size="small">更多</YpButton> </template>
  </YpPageHeader>
</template>
<style scoped>
.demo-ph {
  border: 1px solid var(--yp-color-border, #f0f0f0);
  border-radius: 6px;
}
.crumbs {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: var(--yp-color-text-secondary, #666);
}
.sep {
  opacity: 0.55;
}
.current {
  color: var(--yp-color-text, rgba(0, 0, 0, 0.88));
}
</style>
