<script setup lang="ts">
import { ref } from "vue";
const count = ref(4);
</script>

<template>
  <div class="sb-max">
    <div class="sb-max__actions">
      <YpButton size="small" @click="count++">添加</YpButton>
      <YpButton size="small" @click="count = Math.max(0, count - 1)"
        >删除</YpButton
      >
    </div>
    <YpScrollbar max-height="180px">
      <p v-for="i in count" :key="i" class="sb-item">条目 {{ i }}</p>
    </YpScrollbar>
  </div>
</template>
<style scoped>
.sb-max {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.sb-max__actions {
  display: flex;
  gap: 8px;
}
.sb-item {
  margin: 8px 12px;
  padding: 10px 12px;
  border-radius: 6px;
  background: color-mix(
    in srgb,
    var(--yp-color-primary, #1677ff) 10%,
    transparent
  );
  color: var(--yp-color-primary, #1677ff);
}
</style>
