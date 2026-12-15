<template>
  <div class="stat-row">
    <YpStatistic title="黑色" :value="56.08" unit="%" color="black" />
    <YpStatistic title="蓝色" :value="56.08" unit="%" color="blue" />
    <YpStatistic title="红色" :value="56.08" unit="%" color="red" />
    <YpStatistic title="橙色" :value="56.08" unit="%" color="orange" />
    <YpStatistic title="绿色" :value="56.08" unit="%" color="green" />
    <YpStatistic title="自定义" :value="56.08" unit="%" color="#8b5cf6" />
  </div>
</template>
<style scoped>
.stat-row {
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
}
</style>
