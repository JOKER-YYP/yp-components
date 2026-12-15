<template>
  <div class="demo-row">
    <YpPopover title="悬停" content="hover 触发，可移入卡片" trigger="hover">
      <YpButton>悬停</YpButton>
    </YpPopover>
    <YpPopover title="聚焦" content="focus 触发" trigger="focus">
      <YpButton>聚焦</YpButton>
    </YpPopover>
    <YpPopover title="右键" content="contextmenu 触发" trigger="contextmenu">
      <YpButton>右键</YpButton>
    </YpPopover>
    <YpPopover title="禁用" content="不会打开" disabled>
      <YpButton disabled>禁用</YpButton>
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
