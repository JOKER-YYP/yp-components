<template>
  <div class="demo-col">
    <YpFlex vertical gap="sm">
      <YpButton theme="primary" block>vertical</YpButton>
      <YpButton block>次按钮</YpButton>
      <YpButton variant="outline" block>描边</YpButton>
    </YpFlex>
    <YpFlex orientation="vertical" :gap="12">
      <YpTag>orientation</YpTag> <YpTag theme="primary">vertical</YpTag>
      <YpTag>别名</YpTag>
    </YpFlex>
  </div>
</template>
<script setup lang="ts">
import { Button as YpButton, Flex as YpFlex, Tag as YpTag } from "yp-plus";
</script>
<style scoped>
.demo-col {
  display: flex;
  gap: 32px;
  align-items: flex-start;
}
.demo-col > .yp-flex {
  min-width: 160px;
}
</style>
