<template>
  <div class="divider-demo">
    <p>带文字的分割线可对分隔内容做补充说明。</p>
    <YpDivider content-position="left">左侧文字</YpDivider>
    <p>也可以用 title-placement / align 等别名。</p>
    <YpDivider>居中文字</YpDivider>
    <p>继续阅读下文内容。</p>
    <YpDivider title-placement="right">右侧文字</YpDivider>
    <p>Ant plain 可让文字更接近正文弱样式。</p>
    <YpDivider plain>正文样式</YpDivider>
  </div>
</template>
<style scoped>
.divider-demo p {
  margin: 0;
  color: var(--yp-color-text-secondary);
  line-height: 1.7;
}
</style>
