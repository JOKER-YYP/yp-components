<script setup lang="ts">
import { ref } from "vue";
const val = ref(40);
</script>

<template><YpSlider v-model="val" style="max-width: 320px" /></template>
