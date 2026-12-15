<template>
  <div class="stack">
    <YpProgress :percent="60" text-inside :stroke-width="18" />
    <YpProgress :percentage="80" theme="plump" />
    <YpProgress :percent="45" indicator-placement="inside" :stroke-width="16" />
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
