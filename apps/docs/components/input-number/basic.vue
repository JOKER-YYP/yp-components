<script setup lang="ts">
import { ref } from "vue";
const n = ref(3);
</script>

<template>
  <div class="demo-col">
    <YpInputNumber v-model="n" :min="0" :max="10" />
    <YpInputNumber v-model="n" size="sm" :min="0" :max="10" />
    <YpInputNumber v-model="n" size="lg" :min="0" :max="10" />
    <YpInputNumber v-model="n" disabled />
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
