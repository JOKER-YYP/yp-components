<script setup lang="ts">
import { ref } from "vue";
const range = ref<[string, string]>(["", ""]);
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 16px">
    <YpRangeInput v-model="range" size="lg" clearable />
    <YpRangeInput v-model="range" clearable />
    <YpRangeInput v-model="range" size="sm" clearable />
  </div>
</template>
