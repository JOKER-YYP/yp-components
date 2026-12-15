<template>
  <div class="demo-row">
    <YpPopconfirm title="确定删除这条记录？" @confirm="onOk">
      <YpButton theme="danger">删除</YpButton>
    </YpPopconfirm>
    <YpPopconfirm content="TD content 别名" @confirm="onOk">
      <YpButton>content</YpButton>
    </YpPopconfirm>
  </div>
</template>
<script setup lang="ts">
function onOk() {}
</script>
<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>
