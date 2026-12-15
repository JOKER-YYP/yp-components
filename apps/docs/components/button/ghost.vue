<template>
  <div class="ghost-panel">
    <div class="demo-row">
      <YpButton variant="outline" ghost>幽灵按钮</YpButton>
      <YpButton variant="dashed" ghost>幽灵按钮</YpButton>
      <YpButton variant="text" ghost>幽灵按钮</YpButton>
    </div>
    <div class="demo-row">
      <YpButton theme="primary" variant="outline" ghost>幽灵按钮</YpButton>
      <YpButton theme="success" variant="outline" ghost>幽灵按钮</YpButton>
      <YpButton theme="warning" variant="outline" ghost>幽灵按钮</YpButton>
      <YpButton theme="danger" variant="outline" ghost>幽灵按钮</YpButton>
    </div>
  </div>
</template>
<style scoped>
.ghost-panel {
  width: 100%;
  padding: 20px;
  border-radius: 6px;
  background: linear-gradient(135deg, #1a66ff 0%, #0f4fd1 48%, #00a89d 100%);
}
</style>
