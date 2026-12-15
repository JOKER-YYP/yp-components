<template>
  <div class="demo-col">
    <YpRadioGroup v-model="placement" option-type="button" size="sm">
      <YpRadioButton value="topLeft">Top Left</YpRadioButton>
      <YpRadioButton value="topRight">Top Right</YpRadioButton>
      <YpRadioButton value="bottomLeft">Bottom Left</YpRadioButton>
      <YpRadioButton value="bottomRight">Bottom Right</YpRadioButton>
    </YpRadioGroup>
    <YpButton @click="open">打开通知</YpButton>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import { Notification } from "yp-plus";
import type { NotificationPlacement } from "yp-shared";
const placement = ref<NotificationPlacement>("topRight");
function open() {
  Notification.open({
    title: "位置演示",
    description: `placement: ${placement.value}`,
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
