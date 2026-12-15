<template>
  <div class="demo-fab">
    <YpFloatButton position="absolute" :right="24" :bottom="24" type="default"
      >?</YpFloatButton
    >
    <YpFloatButton position="absolute" :right="80" :bottom="24" type="primary"
      >+</YpFloatButton
    >
  </div>
</template>
<style scoped>
.demo-fab {
  position: relative;
  height: 160px;
  border: 1px dashed var(--yp-color-border, #d9d9d9);
  border-radius: 6px;
  background: var(--yp-color-fill-quaternary, #fafafa);
}
</style>
