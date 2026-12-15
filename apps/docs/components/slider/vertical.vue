<script setup lang="ts">
import { ref } from "vue";
const a = ref(40);
const b = ref<[number, number]>([20, 70]);
</script>

<template>
  <div class="demo-row">
    <YpSlider v-model="a" vertical :height="200" />
    <YpSlider v-model="b" vertical range :height="200" show-stops />
  </div>
</template>
<style scoped>
.demo-row {
  display: flex;
  gap: 56px;
  align-items: flex-start;
  padding: 8px 16px;
}
</style>
