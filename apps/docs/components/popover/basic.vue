<template>
  <div class="demo-row">
    <YpPopover title="标题" content="这是一段气泡卡片内容">
      <YpButton>点击打开</YpButton>
    </YpPopover>
    <YpPopover title="下方" content="placement=bottom" placement="bottom">
      <YpButton>bottom</YpButton>
    </YpPopover>
    <YpPopover title="左侧" content="placement=left" placement="left">
      <YpButton>left</YpButton>
    </YpPopover>
    <YpPopover title="右侧" content="placement=right" placement="right">
      <YpButton>right</YpButton>
    </YpPopover>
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
