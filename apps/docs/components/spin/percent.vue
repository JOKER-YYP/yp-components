<template>
  <div class="demo-row">
    <YpSpin :percent="'auto'" tip="auto" /> <YpSpin :percent="30" tip="30%" />
    <YpSpin :percent="percent" :tip="`${percent}%`" />
  </div>
  <YpButton style="margin-top: 12px" @click="tick">进度 +20</YpButton>
</template>
<script setup lang="ts">
import { ref } from "vue";
const percent = ref(50);
function tick() {
  percent.value = percent.value >= 100 ? 0 :
percent.value + 20;
}
</script>
<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
  align-items: flex-start;
}
</style>
