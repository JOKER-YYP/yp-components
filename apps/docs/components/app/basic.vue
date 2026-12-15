<script setup lang="ts"></script>

<template>
  <YpApp class="demo-app">
    <p class="title">应用根节点</p>
    <p class="desc">
      提供 <code>.yp-app</code> 基础排版重置，并作为反馈 API 的上下文容器。
    </p>
    <YpButton type="primary">在 App 内</YpButton>
  </YpApp>
</template>
<style scoped>
.demo-app {
  padding: 16px;
  border: 1px dashed var(--yp-color-border, #e5e5e5);
  border-radius: 8px;
  background: var(--yp-color-bg, #fff);
}
.title {
  margin: 0 0 8px;
  font-size: 16px;
  font-weight: 600;
}
.desc {
  margin: 0 0 12px;
  color: var(--yp-color-text-secondary, #666);
  font-size: 13px;
}
</style>
