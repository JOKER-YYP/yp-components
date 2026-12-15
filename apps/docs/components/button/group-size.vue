<template>
  <div class="demo-col">
    <YpButtonGroup size="sm">
      <YpButton>Small</YpButton> <YpButton>Small</YpButton>
      <YpButton>Small</YpButton>
    </YpButtonGroup>
    <YpButtonGroup size="md">
      <YpButton>Medium</YpButton> <YpButton>Medium</YpButton>
      <YpButton>Medium</YpButton>
    </YpButtonGroup>
    <YpButtonGroup size="lg">
      <YpButton>Large</YpButton> <YpButton>Large</YpButton>
      <YpButton>Large</YpButton>
    </YpButtonGroup>
  </div>
</template>
<script setup lang="ts">
import { Button as YpButton, ButtonGroup as YpButtonGroup } from "yp-plus";
</script>
<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}
</style>
