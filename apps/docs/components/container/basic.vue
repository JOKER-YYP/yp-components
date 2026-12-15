<template>
  <div class="demo-container">
    <YpContainer>
      <YpContainerHeader>Header</YpContainerHeader>
      <YpContainerMain>Main</YpContainerMain>
    </YpContainer>
  </div>
</template>
<style scoped>
.demo-container :deep(.yp-container) {
  height: 200px;
  border: 1px solid var(--yp-color-border, #d9d9d9);
  border-radius: 6px;
  overflow: hidden;
}
.demo-container :deep(.yp-container__header) {
  background: color-mix(in srgb, var(--yp-color-primary, #1677ff) 12%, #fff);
  justify-content: center;
}
.demo-container :deep(.yp-container__main) {
  background: color-mix(in srgb, var(--yp-color-primary, #1677ff) 6%, #fff);
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
