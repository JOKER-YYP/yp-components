<template>
  <div class="demo-row">
    <YpDropdown :options="actionOptions" trigger="click">
      <YpButton>点击触发</YpButton>
    </YpDropdown>
    <YpDropdown :options="actionOptions" trigger="contextmenu">
      <YpButton>右键触发</YpButton>
    </YpDropdown>
    <YpDropdown :options="actionOptions" disabled>
      <YpButton disabled>禁用</YpButton>
    </YpDropdown>
  </div>
</template>
<script setup lang="ts">
const actionOptions = [
  { label: "编辑", key: "edit" },
  { label: "复制", key: "copy", disabled: true },
  { label: "删除", key: "del", divided: true, danger: true },
];
</script>
<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>
