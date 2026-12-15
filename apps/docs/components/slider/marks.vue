<script setup lang="ts">
import { ref } from "vue";
const val = ref(37);
const marks = { 0: "0°C", 26: "26°C", 37: "37°C", 100: "100°C" };
</script>

<template>
  <div class="demo-col">
    <YpSlider
      v-model="val"
      :marks="marks"
      :format-tooltip="(v) => `${v}°C`"
      style="max-width: 420px"
    />
  </div>
</template>
<style scoped>
.demo-col {
  width: 100%;
  max-width: 460px;
  padding-bottom: 28px;
}
</style>
