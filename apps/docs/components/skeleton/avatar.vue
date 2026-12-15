<template>
  <div class="demo-stack">
    <YpSkeleton avatar active :rows="3" />
    <YpSkeleton
      active
      round
      :avatar="{ shape: 'square', size: 'large' }"
      :title="{ width: '30%' }"
      :paragraph="{ rows: 2, width: ['100%', '80%'] }"
    />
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
