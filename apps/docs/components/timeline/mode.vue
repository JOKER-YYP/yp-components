<script setup lang="ts">
import { ref } from "vue";
const mode = ref<"left" | "right" | "alternate" | "alternate-reverse">(
  "alternate"
);
const items = [
  { content: "事件一", timestamp: "2024-01-01" },
  { content: "事件二", timestamp: "2024-02-01" },
  { content: "事件三", timestamp: "2024-03-01" },
  { content: "事件四", timestamp: "2024-04-01" },
];
</script>

<template>
  <div class="tl-demo">
    <YpRadioGroup v-model="mode" option-type="button" size="sm">
      <YpRadioButton value="left">left</YpRadioButton>
      <YpRadioButton value="right">right</YpRadioButton>
      <YpRadioButton value="alternate">alternate</YpRadioButton>
      <YpRadioButton value="alternate-reverse">alternate-reverse</YpRadioButton>
    </YpRadioGroup>
    <YpTimeline :mode="mode" :items="items" />
  </div>
</template>
<style scoped>
.tl-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>
