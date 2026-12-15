<template>
  <div class="stack">
    <YpProgress :percent="100" status="success" />
    <YpProgress :percent="80" status="warning" />
    <YpProgress :percent="50" status="exception" />
    <YpProgress :percentage="60" status="error" />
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
