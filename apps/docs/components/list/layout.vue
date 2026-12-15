<script setup lang="ts">
import { ref } from "vue";
const layout = ref<"horizontal" | "vertical">("vertical");
const items = [
  {
    key: 1,
    title: "列表主要内容",
    description: "列表内容内容内容内容内容内容内容内容内容内容内容",
    image: "https://tdesign.gtimg.com/demo/demo-image-1.png",
  },
  {
    key: 2,
    title: "列表主要内容",
    description: "列表内容内容内容内容内容内容内容内容内容内容内容",
    image: "https://tdesign.gtimg.com/demo/demo-image-1.png",
  },
];
</script>

<template>
  <div class="list-demo">
    <YpRadioGroup v-model="layout" option-type="button" size="sm">
      <YpRadioButton value="horizontal">horizontal</YpRadioButton>
      <YpRadioButton value="vertical">vertical</YpRadioButton>
    </YpRadioGroup>
    <YpList header="布局" bordered :layout="layout" :data-source="items" />
  </div>
</template>
<style scoped>
.list-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>
