<template>
  <div class="demo-row">
    <YpButtonGroup vertical>
      <YpButton>Top</YpButton> <YpButton>Middle</YpButton>
      <YpButton>Bottom</YpButton>
    </YpButtonGroup>
    <YpButtonGroup direction="vertical" type="primary">
      <YpButton>上</YpButton> <YpButton>中</YpButton> <YpButton>下</YpButton>
    </YpButtonGroup>
  </div>
</template>
<script setup lang="ts">
import { Button as YpButton, ButtonGroup as YpButtonGroup } from "yp-plus";
</script>
<style scoped>
.demo-row {
  display: flex;
  gap: 24px;
  align-items: flex-start;
}
</style>
