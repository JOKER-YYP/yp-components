<template>
  <div class="demo-row">
    <YpSpin tip="加载中..." /> <YpSpin text="EP / TD text" />
    <YpSpin description="Naive description" />
    <YpSpin :spinning="true" :indicator="false" tip="仅文案（无转圈）">
      <div class="box box--empty" />
    </YpSpin>
  </div>
</template>
<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
  align-items: stretch;
}
.box--empty {
  width: 140px;
  min-height: 88px;
  border: 1px dashed var(--yp-color-border);
  border-radius: 8px;
}
</style>
