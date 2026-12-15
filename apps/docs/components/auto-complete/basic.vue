<script setup lang="ts">
import { ref } from "vue";
const text = ref("");
const options = [
  { value: "Burna Bay" },
  { value: "Berlin" },
  { value: "Beijing" },
  { value: "Barcelona" },
];
</script>

<template>
  <YpAutoComplete v-model="text" :options="options" style="max-width: 280px" />
</template>
