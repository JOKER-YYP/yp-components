<template>
  <div class="demo-col">
    <YpFlex reverse gap="md">
      <YpButton theme="primary">1</YpButton> <YpButton>2</YpButton>
      <YpButton variant="outline">3</YpButton>
    </YpFlex>
    <YpFlex vertical reverse gap="sm">
      <YpButton theme="primary">上→下变为倒序</YpButton> <YpButton>2</YpButton>
      <YpButton>3</YpButton>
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
  align-items: flex-start;
}
</style>
