<template>
  <div class="demo-grid">
    <div v-for="t in themes" :key="t" class="demo-cell">
      <div class="demo-label">{{ t }}</div>
      <YpSkeleton :theme="t" animation="gradient" />
    </div>
  </div>
</template>
<script setup lang="ts">
import type { SkeletonTheme } from "yp-shared";
const themes: SkeletonTheme[] = [
  "text",
  "avatar",
  "paragraph",
  "avatar-text",
  "tab",
  "article",
];
</script>
<style scoped>
.demo-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 24px;
}
.demo-label {
  margin-bottom: 8px;
  color: var(--yp-color-text-secondary, #86909c);
  font-size: 13px;
}
</style>
