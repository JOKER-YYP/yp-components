<template>
  <div class="stack">
    <YpProgress :percent="30" /> <YpProgress :percent="50" status="active" />
    <YpProgress :percent="70" /> <YpProgress :percent="100" />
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
