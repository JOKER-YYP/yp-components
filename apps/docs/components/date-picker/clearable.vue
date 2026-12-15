<template>
  <YpDatePicker v-model="date" clearable placeholder="可清空" />
</template>
<script setup lang="ts">
import { ref } from "vue";
const date = ref("2024-06-15");
</script>
