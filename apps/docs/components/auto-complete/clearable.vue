<script setup lang="ts">
import { ref } from "vue";
const text = ref("Beijing");
const options = [
  { value: "Burna Bay" },
  { value: "Berlin" },
  { value: "Beijing" },
  { value: "Barcelona" },
];
</script>

<template>
  <YpAutoComplete
    v-model="text"
    :options="options"
    clearable
    placeholder="可清空"
    style="max-width: 280px"
  />
</template>
