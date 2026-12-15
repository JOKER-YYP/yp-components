<template>
  <div class="demo-row">
    <YpDropdown :options="options" @select="onSelect">
      <YpButton>悬停下拉</YpButton>
    </YpDropdown>
    <YpDropdown :options="options" placement="bottom-start" @select="onSelect">
      <YpButton>bottom-start</YpButton>
    </YpDropdown>
  </div>
</template>
<script setup lang="ts">
const options = [
  { label: "选项一", key: "1" },
  { label: "选项二", key: "2" },
  { label: "选项三", key: "3" },
];
function onSelect(key: string | number) {
  console.log(key);
}
</script>
<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>
