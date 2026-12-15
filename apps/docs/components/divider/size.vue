<template>
  <div class="divider-demo">
    <p>small</p>
    <YpDivider size="small" />
    <p>medium</p>
    <YpDivider size="medium" />
    <p>large</p>
    <YpDivider size="large" />
    <p>自定义 orientationMargin（左侧标题贴近端点）</p>
    <YpDivider content-position="left" :orientation-margin="0"
      >贴近左侧</YpDivider
    >
    <YpDivider content-position="left" orientation-margin="48px"
      >距左 48px</YpDivider
    >
  </div>
</template>
<style scoped>
.divider-demo p {
  margin: 0;
  color: var(--yp-color-text-secondary);
  line-height: 1.7;
}
</style>
