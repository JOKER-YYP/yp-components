<template>
  <div class="demo-affix-bottom">
    <p class="hint">向下滚动页面，按钮会吸底固定。</p>
    <div class="spacer" />
    <YpAffix position="bottom" :offset="24">
      <YpButton type="primary">距底 24px 固钉</YpButton>
    </YpAffix>
  </div>
</template>
<style scoped>
.demo-affix-bottom .hint {
  margin: 0 0 12px;
  color: var(--yp-color-text-secondary, #666);
  font-size: 13px;
}
.spacer {
  height: 40px;
}
</style>
