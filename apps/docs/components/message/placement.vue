<template>
  <div class="demo-col">
    <YpRadioGroup v-model="placement" option-type="button" size="sm">
      <YpRadioButton value="top">Top</YpRadioButton>
      <YpRadioButton value="topLeft">Top Left</YpRadioButton>
      <YpRadioButton value="topRight">Top Right</YpRadioButton>
      <YpRadioButton value="bottom">Bottom</YpRadioButton>
      <YpRadioButton value="bottomLeft">Bottom Left</YpRadioButton>
      <YpRadioButton value="bottomRight">Bottom Right</YpRadioButton>
      <YpRadioButton value="center">Center</YpRadioButton>
    </YpRadioGroup>
    <YpButton @click="open">打开消息</YpButton>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import { Message } from "yp-plus";
import type { MessagePlacement } from "yp-shared";
const placement = ref<MessagePlacement>("top");
function open() {
  Message.open({
    content: `placement: ${placement.value}`,
    placement: placement.value,
    type: "info",
  });
}
</script>
<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}
</style>
