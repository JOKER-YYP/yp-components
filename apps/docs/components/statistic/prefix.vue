<template>
  <div class="stat-row">
    <YpStatistic
      title="账户余额"
      :value="1128.93"
      :precision="2"
      prefix="¥"
      suffix="元"
    />
    <YpStatistic
      title="成交额"
      :value="268500"
      group-separator=","
      decimal-separator="."
    >
      <template #prefix>$</template> <template #suffix>/月</template>
    </YpStatistic>
  </div>
</template>
<style scoped>
.stat-row {
  display: flex;
  flex-wrap: wrap;
  gap: 48px;
}
</style>
