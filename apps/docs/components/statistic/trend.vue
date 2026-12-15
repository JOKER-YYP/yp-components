<template>
  <div class="stat-row">
    <YpStatistic title="总资产" :value="82.76" unit="%" trend="increase" />
    <YpStatistic title="总资产" :value="82.76" unit="%" trend="decrease" />
    <YpStatistic
      title="总资产"
      :value="82.76"
      unit="%"
      trend="decrease"
      trend-placement="right"
    />
  </div>
</template>
<style scoped>
.stat-row {
  display: flex;
  flex-wrap: wrap;
  gap: 48px;
}
</style>
