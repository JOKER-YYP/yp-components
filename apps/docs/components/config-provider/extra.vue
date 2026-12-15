<template>
  <YpConfigProvider theme="dark">
    <div class="dark-panel">
      <YpButton theme="primary">暗色主题</YpButton>
      <YpInput placeholder="暗色下输入框" style="width: 200px" />
    </div>
  </YpConfigProvider>
</template>
<style scoped>
.dark-panel {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
  padding: 16px;
  border-radius: 8px;
  background: var(--yp-bg-color-page, #141414);
}
</style>
