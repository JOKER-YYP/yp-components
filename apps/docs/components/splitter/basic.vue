<template>
  <YpSplitter :default-size="200" style="height: 200px">
    <template #first> <div class="pane pane--a">左侧面板</div> </template>
    <template #second> <div class="pane pane--b">右侧面板</div> </template>
  </YpSplitter>
</template>
<style scoped>
.pane {
  height: 100%;
  padding: 12px;
}
.pane--a {
  background: color-mix(
    in srgb,
    var(--yp-color-primary, #1677ff) 8%,
    transparent
  );
}
.pane--b {
  background: color-mix(
    in srgb,
    var(--yp-color-success, #52c41a) 8%,
    transparent
  );
}
</style>
