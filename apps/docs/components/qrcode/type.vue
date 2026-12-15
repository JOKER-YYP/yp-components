<template>
  <YpSpace>
    <div class="col">
      <span>canvas</span> <YpQRCode value="https://yp-ui.dev" type="canvas" />
    </div>
    <div class="col">
      <span>svg</span> <YpQRCode value="https://yp-ui.dev" type="svg" />
    </div>
  </YpSpace>
</template>
<style scoped>
.col {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 13px;
  color: var(--yp-color-text-secondary, #5c6778);
}
</style>
