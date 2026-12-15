<script setup lang="ts">
import { ref } from "vue";
const open = ref(false);
const steps = [
  {
    target: "#tour-nomask-btn",
    title: "无遮罩引导",
    description: '设置 :mask="false" 后不显示半透明遮罩，仅保留引导卡片。',
    placement: "bottom" as const,
  },
];
</script>

<template>
  <div class="tour-demo">
    <div class="tour-demo__toolbar">
      <YpButton id="tour-nomask-btn">目标按钮</YpButton>
      <YpButton type="primary" @click="open = true">无遮罩引导</YpButton>
    </div>
    <YpTour
      v-model:open="open"
      :mask="false"
      :steps="steps"
      @finish="open = false"
    />
  </div>
</template>
<style scoped>
.tour-demo__toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
}
</style>
