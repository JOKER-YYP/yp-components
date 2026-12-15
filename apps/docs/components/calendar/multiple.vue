<script setup lang="ts">
import { ref } from "vue";
const value = ref<Date[]>([new Date()]);
</script>

<template><YpCalendar v-model="value" multiple theme="card" /></template>
