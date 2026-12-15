<template>
  <div class="stack">
    <YpProgress :percent="50" size="sm" />
    <YpProgress :percent="50" size="md" />
    <YpProgress :percent="50" size="lg" />
    <div class="row">
      <YpProgress type="circle" :percent="60" size="sm" />
      <YpProgress type="circle" :percent="60" size="md" />
      <YpProgress type="circle" :percent="60" size="lg" />
    </div>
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
.row {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  align-items: center;
}
</style>
