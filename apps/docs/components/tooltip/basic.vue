<template>
  <div class="demo-row">
    <YpTooltip title="提示文字"> <YpButton>悬停我</YpButton> </YpTooltip>
    <YpTooltip content="EP content 别名">
      <YpButton>content</YpButton>
    </YpTooltip>
    <YpTooltip title="下方提示" placement="bottom">
      <YpButton>bottom</YpButton>
    </YpTooltip>
    <YpTooltip title="左侧" placement="left">
      <YpButton>left</YpButton>
    </YpTooltip>
    <YpTooltip title="右侧" placement="right">
      <YpButton>right</YpButton>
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
