<template>
  <div class="demo-col">
    <YpFlex gap="small">
      <YpButton v-for="i in 3" :key="'s' + i" size="sm">small</YpButton>
    </YpFlex>
    <YpFlex gap="middle">
      <YpButton v-for="i in 3" :key="'m' + i">middle</YpButton>
    </YpFlex>
    <YpFlex gap="large">
      <YpButton v-for="i in 3" :key="'l' + i">large</YpButton>
    </YpFlex>
    <YpFlex :size="[24, 8]" wrap>
      <YpButton v-for="i in 6" :key="'a' + i">size [24,8]</YpButton>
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
</style>
