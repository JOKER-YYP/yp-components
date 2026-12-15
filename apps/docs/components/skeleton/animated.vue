<template>
  <div class="demo-stack">
    <YpSkeleton active :rows="3" />
    <YpSkeleton animation="flashed" :rows="3" />
    <YpSkeleton :active="false" :rows="3" />
  </div>
</template>
<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 24px;
  max-width: 480px;
}
</style>
