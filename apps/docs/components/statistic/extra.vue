<template>
  <div class="stat-row">
    <YpStatistic title="日活用户" :value="98500" group-separator=",">
      <template #extra> <span class="extra-ok">较昨日 +24%</span> </template>
    </YpStatistic>
    <YpStatistic
      title="月活用户"
      :value="693700"
      group-separator=","
      extra="环比 -12%"
    />
  </div>
</template>
<style scoped>
.stat-row {
  display: flex;
  flex-wrap: wrap;
  gap: 48px;
}
.extra-ok {
  color: var(--yp-color-success, #2ba471);
}
</style>
