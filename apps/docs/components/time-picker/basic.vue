<template><YpTimePicker v-model="time" format="HH:mm:ss" clearable /></template>
<script setup lang="ts">
import { ref } from "vue";
const time = ref<string | null>(null);
</script>
