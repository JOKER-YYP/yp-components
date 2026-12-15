<template>
  <div class="align-demos">
    <YpSpace align="start" class="box">
      <span>start</span> <YpButton>按钮</YpButton>
      <div class="block" />
    </YpSpace>
    <YpSpace align="center" class="box">
      <span>center</span> <YpButton>按钮</YpButton>
      <div class="block" />
    </YpSpace>
    <YpSpace align="end" class="box">
      <span>end</span> <YpButton>按钮</YpButton>
      <div class="block" />
    </YpSpace>
    <YpSpace align="baseline" class="box">
      <span>baseline</span> <YpButton>按钮</YpButton>
      <div class="block" />
    </YpSpace>
  </div>
</template>
<style scoped>
.align-demos {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.box {
  padding: 12px;
  border: 1px dashed var(--yp-color-border);
}
.block {
  width: 48px;
  height: 48px;
  background: var(--yp-color-bg-subtle);
  border-radius: var(--yp-radius-sm);
}
</style>
