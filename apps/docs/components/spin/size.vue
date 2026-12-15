<template>
  <div class="demo-row">
    <YpSpin size="sm" tip="sm / small" />
    <YpSpin size="md" tip="md / medium" />
    <YpSpin size="lg" tip="lg / large" /> <YpSpin :size="48" tip="48px" />
  </div>
</template>
<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
  align-items: flex-start;
}
</style>
