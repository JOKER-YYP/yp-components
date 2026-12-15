<template>
  <YpConfigProvider direction="rtl">
    <div class="demo-row">
      <YpButton theme="primary">RTL 按钮</YpButton>
      <YpInput placeholder="从右到左" style="width: 200px" />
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
