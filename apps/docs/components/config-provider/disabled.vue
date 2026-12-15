<template>
  <YpConfigProvider component-disabled>
    <div class="demo-row">
      <YpButton theme="primary">全局禁用</YpButton>
      <YpInput placeholder="不可编辑" style="width: 200px" />
    </div>
  </YpConfigProvider>
</template>
<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}
</style>
