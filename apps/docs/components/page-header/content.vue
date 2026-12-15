<script setup lang="ts">
function onBack() {}
</script>

<template>
  <YpPageHeader
    class="demo-ph"
    title="项目概览"
    subtitle="更新于今天"
    back
    @back="onBack"
  >
    <template #extra>
      <YpButton size="small" type="primary">编辑</YpButton>
    </template>
    <div class="demo-ph__body">
      <p>这里可以放置页面级摘要、统计或说明内容。</p>
      <p>对应 默认内容区，以及 的 default 插槽。</p>
    </div>
    <template #footer>
      <div class="demo-ph__footer">页脚区域（如 Tabs）</div>
    </template>
  </YpPageHeader>
</template>
<style scoped>
.demo-ph {
  border: 1px solid var(--yp-color-border, #f0f0f0);
  border-radius: 6px;
}
.demo-ph__body {
  color: var(--yp-color-text-secondary, #666);
}
.demo-ph__body p {
  margin: 0 0 8px;
}
.demo-ph__footer {
  padding-top: 8px;
  border-top: 1px solid var(--yp-color-border, #f0f0f0);
  color: var(--yp-color-text-secondary, #666);
  font-size: 13px;
}
</style>
