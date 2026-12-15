<template>
  <YpDatePicker
    v-model="range"
    type="daterange"
    clearable
    :allow-empty="[false, true]"
    separator="→"
    end-placeholder="Till Now"
  />
</template>
<script setup lang="ts">
import { ref } from "vue";
const range = ref<[string | null, string | null]>(["2026-11-19", ""]);
</script>
