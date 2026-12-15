<template>
  <div class="demo-fab">
    <YpFloatButton
      position="absolute"
      :right="24"
      :bottom="24"
      type="primary"
      shape="circle"
      >客</YpFloatButton
    >
    <YpFloatButton
      position="absolute"
      :right="88"
      :bottom="24"
      type="primary"
      shape="square"
      description="HELP"
    >
      文
    </YpFloatButton>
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
