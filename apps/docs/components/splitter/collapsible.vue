<template>
  <YpSplitter style="height: 200px">
    <YpSplitterPanel :default-size="180" collapsible>
      <div class="pane pane--a">可折叠左侧（悬停分隔条）</div>
    </YpSplitterPanel>
    <YpSplitterPanel :min="120">
      <div class="pane pane--b">右侧</div>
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
</style>
