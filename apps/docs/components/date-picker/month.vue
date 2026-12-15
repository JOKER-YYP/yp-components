<template>
  <div style="display: flex; gap: 12px; flex-wrap: wrap">
    <YpDatePicker v-model="month" type="month" clearable placeholder="选择月" />
    <YpDatePicker v-model="year" type="year" clearable placeholder="选择年" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
const month = ref<string | null>(null);
const year = ref<string | null>(null);
</script>
