<template><YpDatePicker v-model="range" type="daterange" clearable /></template>
<script setup lang="ts">
import { ref } from "vue";
const range = ref<[string, string] | null>(null);
</script>
