<template>
  <div class="stack">
    <YpProgress :percent="40" color="#722ed1" />
    <YpProgress
      :percent="70"
      :stroke-color="{ from: '#108ee9', to: '#87d068' }"
      trail-color="#f0f0f0"
    />
    <YpProgress :percent="55" :format="(p) => `${p} 分`" />
    <YpProgress :percent="60" :steps="8" />
    <YpProgress :percent="70" striped striped-flow />
    <YpProgress :percent="30" indeterminate />
  </div>
</template>
<style scoped>
.stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  max-width: 480px;
}
</style>
