<script setup lang="ts">
import { ref } from "vue";
const value = ref<Array<string | number>>(["song4"]);
const options = [
  {
    value: "song0",
    label: "Everybody's Got Something to Hide Except Me and My Monkey",
    disabled: true,
  },
  { value: "song1", label: "Drive My Car" },
  { value: "song2", label: "Norwegian Wood" },
  { value: "song3", label: "You Won't See", disabled: true },
  { value: "song4", label: "Nowhere Man" },
  { value: "song5", label: "Think For Yourself" },
  { value: "song6", label: "The Word" },
  { value: "song7", label: "Michelle", disabled: true },
];
</script>

<template>
  <YpSelect
    v-model="value"
    :options="options"
    multiple
    placeholder="多选"
    style="width: 100%; max-width: 420px"
  />
</template>
