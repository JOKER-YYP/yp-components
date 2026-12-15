<template>
  <YpPagination v-model:current="page" :total="86" />
  <p class="hint">当前页：{{ page }}</p>
</template>
<script setup lang="ts">
import { ref } from "vue";
const page = ref(1);
</script>
<style scoped>
.hint {
  margin-top: 8px;
  color: var(--yp-color-text-secondary);
  font-size: 14px;
}
</style>
