<script setup lang="ts">
function onBack() {}
</script>

<template>
  <YpPageHeader
    class="demo-ph"
    title="页面标题"
    subtitle="这是一段副标题说明"
    back
    @back="onBack"
  />
</template>
<style scoped>
.demo-ph {
  border: 1px solid var(--yp-color-border, #f0f0f0);
  border-radius: 6px;
}
</style>
