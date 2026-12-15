<script setup lang="ts">
import { ref } from "vue";
const text = ref("");
const options = [
  { value: "Alice", label: "Alice" },
  { value: "Bob", label: "Bob" },
  { value: "Carol", label: "Carol", disabled: true },
  { value: "Dave", label: "Dave" },
];
</script>

<template>
  <YpMention v-model="text" :options="options" placeholder="输入 @ 提及用户" />
</template>
