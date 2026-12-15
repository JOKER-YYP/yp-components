<template>
  <YpDatePicker v-model="date" clearable :shortcuts="shortcuts" />
</template>
<script setup lang="ts">
import { ref } from "vue";

const date = ref<string | null>(null);
const shortcuts = [
  { text: "今天", value: () => new Date() },
  {
    text: "一周前",
    value: () => {
      const d = new Date();
      d.setDate(d.getDate() - 7);
      return d;
    },
  },
  {
    text: "一个月前",
    value: () => {
      const d = new Date();
      d.setMonth(d.getMonth() - 1);
      return d;
    },
  },
];
</script>
