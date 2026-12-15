<template>
  <YpSplitter style="height: 200px">
    <YpSplitterPanel :default-size="160" :min="80" :max="280">
      <div class="pane pane--a">Panel A</div>
    </YpSplitterPanel>
    <YpSplitterPanel :min="100">
      <div class="pane pane--b">Panel B</div>
    </YpSplitterPanel>
    <YpSplitterPanel :default-size="140" :min="80">
      <div class="pane pane--c">Panel C</div>
    </YpSplitterPanel>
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
.pane--c {
  background: color-mix(
    in srgb,
    var(--yp-color-warning, #faad14) 12%,
    transparent
  );
}
</style>
