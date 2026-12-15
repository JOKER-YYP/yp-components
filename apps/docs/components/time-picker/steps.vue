<template>
  <YpTimePicker
    v-model="time"
    clearable
    format="HH:mm"
    :hour-step="2"
    :minute-step="15"
  />
</template>
<script setup lang="ts">
import { ref } from "vue";
const time = ref<string | null>(null);
</script>
