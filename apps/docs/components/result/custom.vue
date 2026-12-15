<template>
  <div class="stack">
    <YpResult
      icon="primary"
      title="自定义图标状态"
      subtitle="可用 icon 传预设；亦支持 theme / description 别名"
    />
    <YpResult title="自定义插图" sub-title="通过 #icon 插槽完全自定义">
      <template #icon> <span class="custom-badge">OK</span> </template>
      <template #extra> <YpButton theme="primary">知道了</YpButton> </template>
    </YpResult>
  </div>
</template>
<style scoped>
.stack {
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.custom-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: var(--yp-color-primary);
  color: #fff;
  font-size: 16px;
  font-weight: 600;
}
</style>
