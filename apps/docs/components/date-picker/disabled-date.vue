<template>
  <YpDatePicker v-model="date" clearable :disabled-date="disablePast" />
</template>
<script setup lang="ts">
import { ref } from "vue";

const date = ref<string | null>(null);

function disablePast(d: Date) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return d.getTime() < today.getTime();
}
</script>
