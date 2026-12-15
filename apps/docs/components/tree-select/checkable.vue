<script setup lang="ts">
import { ref } from "vue";
const value = ref<(string | number)[]>([]);
const options = [
  {
    value: "fruits",
    label: "水果",
    children: [
      { value: "apple", label: "苹果" },
      { value: "banana", label: "香蕉" },
    ],
  },
  {
    value: "veg",
    label: "蔬菜",
    children: [
      { value: "tomato", label: "番茄" },
      { value: "potato", label: "土豆" },
    ],
  },
];
</script>

<template>
  <div class="demo-col">
    <YpTreeSelect
      v-model="value"
      :options="options"
      checkable
      default-expand-all
      style="max-width: 320px"
    />
    <p class="demo-hint">已选：{{ value.join("、") || "无" }}</p>
  </div>
</template>
<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-width: 360px;
}
.demo-hint {
  margin: 0;
  font-size: 13px;
  color: var(--vp-c-text-2);
}
</style>
