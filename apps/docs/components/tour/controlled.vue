<script setup lang="ts">
import { ref } from "vue";
const open = ref(false);
const current = ref(0);
const steps = [
  {
    element: "#tour-ctrl-1",
    title: "第一步",
    body: "风格可用 element / body 字段。",
    placement: "bottom" as const,
  },
  {
    element: "#tour-ctrl-2",
    title: "第二步",
    body: "current 受控，可外部切换步骤。",
    placement: "bottom" as const,
  },
];
</script>

<template>
  <div class="tour-demo">
    <div class="tour-demo__toolbar">
      <YpButton id="tour-ctrl-1">步骤 1 目标</YpButton>
      <YpButton id="tour-ctrl-2">步骤 2 目标</YpButton>
    </div>
    <div class="tour-demo__toolbar">
      <YpButton @click="open = true">打开</YpButton>
      <YpButton :disabled="!open" @click="current = Math.max(0, current - 1)"
        >上一步</YpButton
      >
      <YpButton
        :disabled="!open"
        @click="current = Math.min(steps.length - 1, current + 1)"
        >下一步</YpButton
      >
      <span class="hint">current: {{ current }}</span>
    </div>
    <YpTour
      v-model:open="open"
      v-model:current="current"
      :steps="steps"
      :hide-skip="false"
    />
  </div>
</template>
<style scoped>
.tour-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.tour-demo__toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
}
.hint {
  font-size: 13px;
  color: var(--yp-color-text-secondary, #666);
}
</style>
