<template>
  <div class="demo-stack"><YpSkeleton /> <YpSkeleton :rows="5" /></div>
</template>
<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 24px;
  max-width: 480px;
}
</style>
