<template>
  <div class="demo-row">
    <YpTooltip title="深色主题（默认）" effect="dark">
      <YpButton>dark</YpButton>
    </YpTooltip>
    <YpTooltip title="浅色主题" effect="light">
      <YpButton>light</YpButton>
    </YpTooltip>
    <YpTooltip title="自定义颜色" color="#2ba471">
      <YpButton>color</YpButton>
    </YpTooltip>
    <YpTooltip title="无箭头" :show-arrow="false">
      <YpButton>无箭头</YpButton>
    </YpTooltip>
  </div>
</template>
<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>
