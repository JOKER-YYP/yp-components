<script setup lang="ts">
import { ref } from "vue";
const val = ref(20);
const withStops = ref(30);
</script>

<template>
  <div class="demo-col">
    <YpSlider v-model="val" :min="10" :max="50" :step="5" block />
    <YpSlider v-model="withStops" :step="10" show-stops block />
    <YpSlider :model-value="30" disabled style="max-width: 320px" />
  </div>
</template>
<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
  max-width: 360px;
}
</style>
