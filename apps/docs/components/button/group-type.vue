<template>
  <div class="demo-col">
    <YpButtonGroup type="primary">
      <YpButton>Primary</YpButton> <YpButton>Primary</YpButton>
      <YpButton>Primary</YpButton>
    </YpButtonGroup>
    <YpButtonGroup theme="success">
      <YpButton>Success</YpButton> <YpButton>Success</YpButton>
      <YpButton>Success</YpButton>
    </YpButtonGroup>
    <YpButtonGroup type="danger">
      <YpButton>Danger</YpButton> <YpButton disabled>Disabled</YpButton>
      <YpButton>Danger</YpButton>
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
