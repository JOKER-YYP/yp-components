<template>
  <YpTimePicker v-model="range" is-range clearable format="HH:mm" />
</template>
<script setup lang="ts">
import { ref } from "vue";
const range = ref<[string, string] | null>(null);
</script>
