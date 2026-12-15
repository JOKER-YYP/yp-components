<script setup lang="ts">
import { ref } from "vue";
const open = ref(false);
const steps = [
  {
    target: "#tour-primary-a",
    title: "主色引导",
    description: 'type="primary" 时使用主题色背景。',
    placement: "right" as const,
  },
  {
    target: "#tour-primary-b",
    title: "可跳过",
    description: "支持跳过、上一步、下一步与完成。",
    placement: "left" as const,
  },
];
</script>

<template>
  <div class="tour-demo">
    <div class="row">
      <YpButton id="tour-primary-a">目标 A</YpButton> <span style="flex: 1" />
      <YpButton id="tour-primary-b">目标 B</YpButton>
    </div>
    <YpButton type="primary" @click="open = true">打开主色引导</YpButton>
    <YpTour v-model:open="open" type="primary" :steps="steps" />
  </div>
</template>
<style scoped>
.tour-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.row {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 48px;
}
</style>
