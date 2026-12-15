<script setup lang="ts">
import { ref } from "vue";
const value = ref<string | number | null>(null);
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
  { value: "song8", label: "What goes on" },
  { value: "song9", label: "Girl" },
];
</script>

<template>
  <YpSelect
    v-model="value"
    :options="options"
    placeholder="请选择"
    style="width: 320px"
  />
</template>
