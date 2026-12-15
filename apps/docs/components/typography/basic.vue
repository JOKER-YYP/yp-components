<template>
  <div class="typo-demo">
    <YpTitle :level="1">h1. YP Design</YpTitle>
    <YpTitle :level="2">h2. YP Design</YpTitle>
    <YpTitle :level="3">h3. YP Design</YpTitle>
    <YpTitle :level="4">h4. YP Design</YpTitle>
    <YpTitle :level="5">h5. YP Design</YpTitle>
    <YpTitle level="h6">h6. YP Design</YpTitle>
    <YpParagraph> 排版组件用于展示标题、正文与链接，能力 </YpParagraph>
    <YpText type="secondary">次要说明文字</YpText> <br />
    <YpLink href="https://example.com" target="_blank">外链链接</YpLink>
  </div>
</template>
<style scoped>
.typo-demo :deep(.yp-title) {
  margin-bottom: 0.35rem;
}
.typo-demo :deep(.yp-paragraph) {
  margin-top: 0.75rem;
}
</style>
