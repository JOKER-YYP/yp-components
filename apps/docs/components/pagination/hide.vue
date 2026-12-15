<template>
  <div class="stack">
    <p class="hint">total=8、pageSize=10 → 仅一页，hideOnSinglePage 时隐藏</p>
    <YpPagination :total="8" :page-size="10" hide-on-single-page />
    <p class="hint">对比：不隐藏</p>
    <YpPagination :total="8" :page-size="10" />
  </div>
</template>
<style scoped>
.stack {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.hint {
  color: var(--yp-color-text-secondary);
  font-size: 14px;
  margin: 0;
}
</style>
