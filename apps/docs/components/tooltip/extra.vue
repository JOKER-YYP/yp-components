<template>
  <div class="demo-row">
    <YpTooltip title="点击显示" trigger="click">
      <YpButton>点击</YpButton>
    </YpTooltip>
    <YpTooltip title="聚焦显示" trigger="focus">
      <YpButton>聚焦</YpButton>
    </YpTooltip>
    <YpTooltip title="右键显示" trigger="contextmenu">
      <YpButton>右键</YpButton>
    </YpTooltip>
    <YpTooltip title="禁用态" disabled>
      <YpButton disabled>禁用</YpButton>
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
