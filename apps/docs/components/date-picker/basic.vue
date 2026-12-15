<template><YpDatePicker v-model="date" clearable /></template>
<script setup lang="ts">
import { ref } from "vue";
const date = ref<string | null>(null);
</script>
