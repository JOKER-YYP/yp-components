<script setup lang="ts">
import { ref } from "vue";
const val = ref<[number, number]>([20, 60]);
</script>

<template>
  <div class="demo-col">
    <YpSlider v-model="val" range style="max-width: 360px" />
    <p class="demo-hint">当前：{{ val[0] }} — {{ val[1] }}</p>
  </div>
</template>
<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
  max-width: 400px;
}
.demo-hint {
  margin: 0;
  font-size: 13px;
  color: var(--vp-c-text-2);
}
</style>
