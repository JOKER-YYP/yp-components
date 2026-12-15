<template>
  <div class="demo-row">
    <YpIcon :size="24" spin> <LoadingSvg /> </YpIcon>
    <YpIcon :size="24" :rotate="45" color="var(--yp-color-warning)">
      <StarSvg />
    </YpIcon>
    <YpIcon :size="24" :rotate="90" color="var(--yp-color-primary)">
      <SearchSvg />
    </YpIcon>
  </div>
</template>
<script setup lang="ts">
import StarSvg from "./StarSvg.vue";
import SearchSvg from "./SearchSvg.vue";
import LoadingSvg from "./LoadingSvg.vue";
</script>
<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>
