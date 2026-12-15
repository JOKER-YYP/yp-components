<script setup lang="ts">
import { ref } from "vue";
const score = ref(2.5);
</script>

<template>
  <div class="demo-col">
    <YpRate v-model="score" allow-half clearable />
    <p class="demo-hint">当前：{{ score }}（再次点击同值可清空）</p>
    <YpRate :model-value="4" disabled />
  </div>
</template>
<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}
.demo-hint {
  margin: 0;
  font-size: 13px;
  color: var(--vp-c-text-2);
}
</style>
