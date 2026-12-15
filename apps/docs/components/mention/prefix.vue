<script setup lang="ts">
import { ref } from "vue";
const text = ref("");
const atOptions = [
  { value: "Alice", label: "Alice" },
  { value: "Bob", label: "Bob" },
];
const tagOptions = [
  { value: "bug", label: "#bug" },
  { value: "feat", label: "#feat" },
  { value: "docs", label: "#docs" },
];
const options = ref(atOptions);
function onSearch(_pattern: string, prefix: string) {
  options.value = prefix === "#" ? tagOptions : atOptions;
}
</script>

<template>
  <YpMention
    v-model="text"
    :options="options"
    :prefix="['@', '#']"
    placeholder="输入 @ 提人，# 提标签"
    @search="onSearch"
  />
</template>
