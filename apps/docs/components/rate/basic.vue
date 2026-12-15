<script setup lang="ts">
import { ref } from "vue";
const score = ref(3);
</script>

<template><YpRate v-model="score" /></template>
