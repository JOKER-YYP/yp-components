<template>
  <div class="demo-row">
    <span>首页</span> <YpDivider direction="vertical" /> <span>文档</span>
    <YpDivider vertical /> <span>组件</span>
    <YpDivider layout="vertical" dashed /> <span>资源</span>
  </div>
</template>
<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  color: var(--yp-color-text);
}
</style>
