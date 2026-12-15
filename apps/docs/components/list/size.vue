<script setup lang="ts">
import { ref } from "vue";
const size = ref<"small" | "medium" | "large">("medium");
const items = [
  { key: 1, title: "列表内容一", description: "尺寸演示" },
  { key: 2, title: "列表内容二", description: "尺寸演示" },
];
</script>

<template>
  <div class="list-demo">
    <YpRadioGroup v-model="size" option-type="button" size="sm">
      <YpRadioButton value="small">small</YpRadioButton>
      <YpRadioButton value="medium">medium</YpRadioButton>
      <YpRadioButton value="large">large</YpRadioButton>
    </YpRadioGroup>
    <YpList header="尺寸" bordered :size="size" :data-source="items" />
  </div>
</template>
<style scoped>
.list-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>
