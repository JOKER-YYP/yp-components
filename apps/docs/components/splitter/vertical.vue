<template>
  <YpSplitter layout="vertical" :default-size="96" style="height: 240px">
    <template #first> <div class="pane pane--a">上方</div> </template>
    <template #second> <div class="pane pane--b">下方</div> </template>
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
    var(--yp-color-warning, #faad14) 12%,
    transparent
  );
}
.pane--b {
  background: color-mix(in srgb, var(--yp-color-info, #1677ff) 8%, transparent);
}
</style>
