<template>
  <div class="demo-row">
    <YpEmpty type="empty" description="暂无数据" />
    <YpEmpty type="success" title="成功" description="操作完成" />
    <YpEmpty type="fail" title="失败" description="请稍后重试" />
  </div>
</template>
<style scoped>
.demo-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 16px;
}
</style>
