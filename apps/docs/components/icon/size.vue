<template>
  <div class="demo-row">
    <YpIcon size="sm"><StarSvg /></YpIcon>
    <YpIcon size="md"><StarSvg /></YpIcon>
    <YpIcon size="lg"><StarSvg /></YpIcon>
    <YpIcon :size="28"><StarSvg /></YpIcon>
    <YpIcon size="2em"><StarSvg /></YpIcon>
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
