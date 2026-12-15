<template>
  <YpConfigProvider size="lg" :theme="{ token: { colorPrimary: '#1677ff' } }">
    <div class="stack">
      <div class="demo-row">
        <span class="label">外层 lg</span>
        <YpButton theme="primary">外层</YpButton>
        <YpInput placeholder="外层尺寸" style="width: 160px" />
      </div>
      <YpConfigProvider
        size="sm"
        :theme="{ token: { colorPrimary: '#d4380d' } }"
      >
        <div class="demo-row inner">
          <span class="label">内层 sm + 覆盖色</span>
          <YpButton theme="primary">内层</YpButton>
          <YpInput placeholder="内层尺寸" style="width: 160px" />
        </div>
      </YpConfigProvider>
    </div>
  </YpConfigProvider>
</template>
<style scoped>
.stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}
.inner {
  padding: 12px;
  border-radius: 8px;
  background: var(--yp-bg-color-container, #fafafa);
}
.label {
  min-width: 140px;
  color: var(--yp-text-color-secondary, #666);
  font-size: 13px;
}
</style>
