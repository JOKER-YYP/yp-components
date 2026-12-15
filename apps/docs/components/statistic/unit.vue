<template>
  <div class="stat-row">
    <YpStatistic title="总资产" :value="82.76" unit="%" trend="increase" />
    <YpStatistic
      title="总资产"
      :value="82.76"
      unit="USD"
      trend="increase"
      color="blue"
    />
    <YpStatistic
      title="总资产"
      :value="82.76"
      unit="%"
      trend="decrease"
      color="red"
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
