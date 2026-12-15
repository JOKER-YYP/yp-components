<script setup lang="ts">
import { ref } from "vue";
const value = ref(new Date());
</script>

<template><YpCalendar v-model="value" theme="card" /></template>
