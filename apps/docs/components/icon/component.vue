<template>
  <div class="demo-row">
    <YpIcon :size="24" :component="StarSvg" />
    <YpIcon :size="24" color="var(--yp-color-success)" :component="SearchSvg" />
    <YpButton theme="primary">
      <YpIcon :component="SearchSvg" /> 搜索
    </YpButton>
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
}
</style>
