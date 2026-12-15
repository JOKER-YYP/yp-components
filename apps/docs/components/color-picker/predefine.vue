<script setup lang="ts">
import { ref } from "vue";
const color = ref("#ff4500");
const predefine = [
  "#ff4500",
  "#ff8c00",
  "#ffd700",
  "#90ee90",
  "#00ced1",
  "#1e90ff",
  "#c71585",
  "rgba(255, 69, 0, 0.68)",
];
</script>

<template>
  <YpColorPicker
    v-model="color"
    show-alpha
    show-preview
    :predefine="predefine"
  />
</template>
