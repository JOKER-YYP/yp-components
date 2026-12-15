<template>
  <div class="row">
    <YpResult status="403">
      <template #extra> <YpButton>返回首页</YpButton> </template>
    </YpResult>
    <YpResult status="404">
      <template #extra>
        <YpButton theme="primary">返回首页</YpButton>
      </template>
    </YpResult>
    <YpResult status="500">
      <template #extra> <YpButton>刷新重试</YpButton> </template>
    </YpResult>
  </div>
</template>
<style scoped>
.row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 8px;
  align-items: start;
}
.row :deep(.yp-result) {
  padding: 24px 12px;
}
</style>
