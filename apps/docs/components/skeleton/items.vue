<template>
  <div class="demo-stack">
    <div class="demo-row">
      <YpSkeletonItem variant="circle" active />
      <YpSkeletonItem variant="button" active />
      <YpSkeletonItem variant="input" active />
      <YpSkeletonItem variant="text" style="width: 120px" active />
    </div>
    <div class="demo-row">
      <YpSkeletonItem variant="h1" style="width: 200px" active />
      <YpSkeletonItem variant="caption" style="width: 80px" active />
    </div>
    <YpSkeleton :width="120" :height="120" circle animated />
    <YpSkeleton text :width="180" animated />
  </div>
</template>
<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.demo-row {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}
</style>
