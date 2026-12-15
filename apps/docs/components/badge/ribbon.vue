<template>
  <div class="demo-col ribbon-demo">
    <YpBadgeRibbon text="新品">
      <div class="ribbon-card">Ribbon end（默认）</div>
    </YpBadgeRibbon>
    <YpBadgeRibbon text="热卖" color="#00a870" placement="start">
      <div class="ribbon-card">Ribbon start + 自定义色</div>
    </YpBadgeRibbon>
  </div>
</template>
<style scoped>
.ribbon-demo {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 20px;
}
.ribbon-card {
  padding: 24px 16px;
  background: var(--yp-demo-code-bg, #f4f6f8);
  border: 1px solid var(--yp-demo-border, #e2e8f0);
  border-radius: 6px;
  min-height: 72px;
}
</style>
