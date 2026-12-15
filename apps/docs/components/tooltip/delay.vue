<template>
  <div class="demo-row">
    <YpTooltip title="延迟 500ms 显示" :delay="500" :duration="200">
      <YpButton>延迟显示</YpButton>
    </YpTooltip>
    <YpTooltip
      title="秒级延迟"
      :mouse-enter-delay="0.3"
      :mouse-leave-delay="0.2"
    >
      <YpButton>秒级 delay</YpButton>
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
