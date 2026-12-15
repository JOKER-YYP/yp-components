<template>
  <div class="row">
    <YpResult icon="primary" title="主要提示" sub-title="请根据提示进行操作">
      <template #extra> <YpButton theme="primary">返回</YpButton> </template>
    </YpResult>
    <YpResult status="success" title="成功提示" sub-title="请根据提示进行操作">
      <template #extra> <YpButton theme="primary">返回</YpButton> </template>
    </YpResult>
    <YpResult status="warning" title="警告提示" sub-title="请根据提示进行操作">
      <template #extra> <YpButton theme="primary">返回</YpButton> </template>
    </YpResult>
    <YpResult status="error" title="错误提示" sub-title="请根据提示进行操作">
      <template #extra> <YpButton theme="primary">返回</YpButton> </template>
    </YpResult>
    <YpResult status="info" title="信息提示">
      <template #sub-title>
        <p class="slot-sub">使用插槽自定义副标题</p>
      </template>
      <template #extra> <YpButton theme="primary">返回</YpButton> </template>
    </YpResult>
  </div>
</template>
<style scoped>
.row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 0;
  align-items: start;
}
.row :deep(.yp-result) {
  padding: 24px 12px;
}
.slot-sub {
  margin: 0;
  color: var(--yp-color-text-secondary, #606266);
  font-size: 14px;
  line-height: 1.3;
}
</style>
