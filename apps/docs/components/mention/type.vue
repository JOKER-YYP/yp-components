<script setup lang="ts">
import { ref } from "vue";
const text = ref("");
const area = ref("");
const options = [
  { value: "Alice", label: "Alice" },
  { value: "Bob", label: "Bob" },
  { value: "Carol", label: "Carol" },
];
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 12px">
    <YpMention
      v-model="text"
      type="text"
      clearable
      :options="options"
      placeholder="单行输入 + 可清空"
    />
    <YpMention
      v-model="area"
      :options="options"
      :autosize="{ minRows: 2, maxRows: 6 }"
      whole
      highlight
      highlight-color="rgba(22, 119, 255, 0.18)"
      status="warning"
      placeholder="whole 整串选中删除 + highlight 高亮"
    />
  </div>
</template>
