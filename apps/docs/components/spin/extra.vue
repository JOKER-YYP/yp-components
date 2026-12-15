<template>
  <div class="demo-col">
    <YpSpin
      :spinning="true"
      inherit-color
      class="inherit-demo"
      tip="inheritColor"
    >
      <div class="box">继承文字色</div>
    </YpSpin>
    <YpSpin :spinning="true" :show-overlay="false" tip="无遮罩">
      <div class="box">showOverlay=false</div>
    </YpSpin>
    <YpSpin>
      <template #indicator>
        <span class="custom-spinner" aria-hidden="true" />
      </template>
      <template #tip>自定义指示符</template>
      <div class="box">indicator slot</div>
    </YpSpin>
  </div>
</template>
<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.box {
  padding: 32px 24px;
  border: 1px dashed var(--yp-color-border);
  border-radius: 8px;
}
.inherit-demo {
  color: var(--yp-color-danger);
}
.custom-spinner {
  display: inline-block;
  box-sizing: border-box;
  width: 28px;
  height: 28px;
  border: 3px solid transparent;
  border-top-color: var(--yp-color-primary);
  border-right-color: var(--yp-color-primary);
  border-radius: 50%;
  animation: yp-docs-spin 0.7s linear infinite;
}
@keyframes yp-docs-spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
