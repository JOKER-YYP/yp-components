<template>
  <div class="demo-stack">
    <div class="demo-toolbar">
      <span>加载中</span> <YpSwitch v-model="loading" />
    </div>
    <YpSkeleton
      style="width: 240px"
      :loading="loading"
      animated
      :throttle="{ leading: 300, trailing: 300 }"
    >
      <template #template>
        <YpSkeletonItem variant="image" style="width: 240px; height: 160px" />
        <div style="padding: 14px 0 0">
          <YpSkeletonItem variant="h3" style="width: 50%" />
          <div
            style="
              display: flex;
              align-items: center;
              margin-top: 16px;
              height: 16px;
            "
          >
            <YpSkeletonItem variant="text" style="margin-right: 16px" />
            <YpSkeletonItem variant="text" style="width: 30%" />
          </div>
        </div>
      </template>
      <div class="demo-card">
        <div class="demo-card__cover" />
        <div class="demo-card__body">
          <h3>美味汉堡</h3>
          <p>加载完成后展示真实内容。</p>
        </div>
      </div>
    </YpSkeleton>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
const loading = ref(true);
</script>
<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.demo-toolbar {
  display: flex;
  align-items: center;
  gap: 12px;
}
.demo-card {
  width: 240px;
  border: 1px solid var(--yp-color-border, #e5e6eb);
  border-radius: 8px;
  overflow: hidden;
}
.demo-card__cover {
  height: 160px;
  background: linear-gradient(135deg, #f5d6a8, #e8a87c);
}
.demo-card__body {
  padding: 14px;
}
.demo-card__body h3 {
  margin: 0 0 8px;
  font-size: 16px;
}
.demo-card__body p {
  margin: 0;
  color: var(--yp-color-text-secondary, #86909c);
  font-size: 13px;
}
</style>
