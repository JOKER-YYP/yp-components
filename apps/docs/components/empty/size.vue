<template>
  <div class="demo-row">
    <YpEmpty size="sm" description="sm / small" />
    <YpEmpty size="md" description="md / medium" />
    <YpEmpty size="lg" description="lg / large" />
  </div>
</template>
<style scoped>
.demo-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 16px;
  align-items: end;
}
</style>
