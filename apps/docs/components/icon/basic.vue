<template>
  <div class="demo-row">
    <YpIcon> <StarSvg /> </YpIcon> <YpIcon> <SearchSvg /> </YpIcon>
    <YpIcon color="var(--yp-color-primary)"> <StarSvg /> </YpIcon>
  </div>
</template>
<script setup lang="ts">
import StarSvg from "./StarSvg.vue";
import SearchSvg from "./SearchSvg.vue";
</script>
<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
  font-size: 20px;
}
</style>
