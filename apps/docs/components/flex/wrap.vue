<template>
  <YpFlex wrap gap="small" style="width: 280px">
    <YpButton v-for="i in 8" :key="i" size="sm">Button {{ i }}</YpButton>
  </YpFlex>
</template>
<script setup lang="ts">
import { Button as YpButton, Flex as YpFlex } from "yp-plus";
</script>
