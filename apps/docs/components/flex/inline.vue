<template>
  <div>
    文本前
    <YpFlex inline gap="sm" align="center">
      <YpButton size="sm" theme="primary">A</YpButton>
      <YpButton size="sm">B</YpButton>
    </YpFlex>
    文本后
  </div>
</template>
<script setup lang="ts">
import { Button as YpButton, Flex as YpFlex } from "yp-plus";
</script>
