<template>
  <div class="stack">
    <YpPagination
      v-model:current="page"
      v-model:page-size="size"
      :total="200"
      show-size-changer
      show-total
      show-quick-jumper
      :page-size-options="[10, 20, 50, 100]"
    />
    <p class="hint">当前：第 {{ page }} 页，每页 {{ size }} 条</p>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
const page = ref(1);
const size = ref(10);
</script>
<style scoped>
.stack {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.hint {
  color: var(--yp-color-text-secondary);
  font-size: 14px;
}
</style>
