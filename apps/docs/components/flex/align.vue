<template>
  <div class="demo-col">
    <YpFlex justify="space-between" align="center" gap="md" class="box">
      <YpButton theme="primary">Primary</YpButton> <YpButton>Default</YpButton>
      <YpButton size="sm">Small</YpButton>
    </YpFlex>
    <YpFlex justify="center" align="flex-end" gap="md" class="box">
      <YpButton theme="primary">Primary</YpButton> <YpButton>Default</YpButton>
      <YpButton size="lg">Large</YpButton>
    </YpFlex>
    <YpFlex justify="between" align="baseline" gap="md" class="box">
      <YpButton theme="primary">短名 between</YpButton>
      <span class="muted">baseline</span> <YpButton size="sm">Small</YpButton>
    </YpFlex>
  </div>
</template>
<script setup lang="ts">
import { Button as YpButton, Flex as YpFlex } from "yp-plus";
</script>
<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.box {
  width: 100%;
  padding: 12px;
  background: var(--yp-color-fill-secondary, #f5f5f5);
  border-radius: 6px;
  min-height: 64px;
}
.muted {
  color: var(--yp-color-text-secondary, #666);
  font-size: 12px;
}
</style>
