<template>
  <div class="demo-row">
    <YpIcon :size="28" :depth="1"><StarSvg /></YpIcon>
    <YpIcon :size="28" :depth="2"><StarSvg /></YpIcon>
    <YpIcon :size="28" :depth="3"><StarSvg /></YpIcon>
    <YpIcon :size="28" :depth="4"><StarSvg /></YpIcon>
    <YpIcon :size="28" :depth="5"><StarSvg /></YpIcon>
  </div>
</template>
<script setup lang="ts">
import StarSvg from "./StarSvg.vue";
</script>
<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>
