<template>
  <div class="stat-row">
    <YpStatistic title="总资产" :value="27800" />
    <YpStatistic label="活跃用户" :value="112893" tabular-nums />
    <YpStatistic title="加载中" :value="0" loading />
  </div>
</template>
<style scoped>
.stat-row {
  display: flex;
  flex-wrap: wrap;
  gap: 48px;
}
</style>
