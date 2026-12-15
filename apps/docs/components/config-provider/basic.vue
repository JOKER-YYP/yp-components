<template>
  <YpConfigProvider size="lg">
    <div class="demo-row">
      <YpButton theme="primary">大号按钮</YpButton>
      <YpInput placeholder="继承 size=lg" style="width: 200px" />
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
