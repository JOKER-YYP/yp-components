<script setup lang="ts">
import { ref } from "vue";
const loading = ref(true);
</script>

<template>
  <div class="demo-col">
    <YpButton size="sm" @click="loading = !loading">
      {{ loading ? "显示内容" : "显示骨架" }}
    </YpButton>
    <YpCard title="加载中" :loading="loading" style="width: 360px">
      <p style="margin: 0 0 8px">数据就绪后展示的正文内容。</p>
      <p style="margin: 0 0 8px">
        骨架叠加在内容之上，切换 loading 时卡片宽高保持一致。
      </p>
      <p style="margin: 0">可放置多行文案、列表或表单字段。</p>
    </YpCard>
  </div>
</template>
<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}
</style>
