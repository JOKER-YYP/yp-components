<script setup lang="ts">
import { ref } from "vue";
const open = ref(false);
const steps = [
  {
    target: "#tour-demo-save",
    title: "保存操作",
    description: "点击这里可以保存当前内容。",
    placement: "bottom" as const,
  },
  {
    target: "#tour-demo-more",
    title: "更多功能",
    description: "在这里可以找到更多操作入口。",
    placement: "bottom" as const,
  },
  {
    title: "完成引导",
    description: "没有指定目标时，引导卡片会居中显示。",
    placement: "center" as const,
  },
];
</script>

<template>
  <div class="tour-demo">
    <div class="tour-demo__toolbar">
      <YpButton id="tour-demo-save" type="primary">保存</YpButton>
      <YpButton id="tour-demo-more">更多</YpButton>
      <YpButton @click="open = true">开始引导</YpButton>
    </div>
    <YpTour v-model:open="open" :steps="steps" @finish="open = false" />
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
