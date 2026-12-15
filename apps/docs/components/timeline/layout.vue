<script setup lang="ts">
import { ref } from "vue";
const layout = ref<"vertical" | "horizontal">("horizontal");
const items = [
  { label: "2022-01-01", content: "事件一" },
  { label: "2022-02-01", content: "事件二" },
  { label: "2022-03-01", content: "事件三" },
  { label: "2022-04-01", content: "事件四" },
];
</script>

<template>
  <div class="tl-demo">
    <YpRadioGroup v-model="layout" option-type="button" size="sm">
      <YpRadioButton value="vertical">vertical</YpRadioButton>
      <YpRadioButton value="horizontal">horizontal</YpRadioButton>
    </YpRadioGroup>
    <YpTimeline :layout="layout" mode="same" :items="items" />
  </div>
</template>
<style scoped>
.tl-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>
