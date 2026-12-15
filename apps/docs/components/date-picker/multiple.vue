<template>
  <div
    style="display: flex; flex-direction: column; gap: 12px; max-width: 420px"
  >
    <YpDatePicker
      v-model="dates"
      type="dates"
      clearable
      placeholder="选择日期"
    />
    <YpDatePicker v-model="weeks" type="weeks" clearable placeholder="选择周" />
    <YpDatePicker
      v-model="quarters"
      type="quarters"
      clearable
      placeholder="选择季度"
    />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
const dates = ref<string[]>(["2024-01-04", "2024-01-12", "2024-01-16"]);
const weeks = ref<string[]>(["2026-44周", "2026-47周", "2026-46周"]);
const quarters = ref<string[]>(["2026-Q2", "2026-Q3"]);
</script>
