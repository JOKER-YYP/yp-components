<script setup lang="ts">
import { ref } from "vue";
const value = ref<string | number | null>(null);
const options = [
  {
    type: "group",
    label: "Rubber Soul",
    key: "Rubber Soul",
    children: [
      { label: "Drive My Car", value: "song1" },
      { label: "Norwegian Wood", value: "song2" },
      { label: "Nowhere Man", value: "song4" },
      { label: "Michelle", value: "song7", disabled: true },
      { label: "In My Life", value: "song11" },
    ],
  },
  {
    type: "group",
    label: "Let It Be",
    key: "Let It Be",
    children: [
      { label: "Two Of Us", value: "Two Of Us" },
      { label: "Across The Universe", value: "Across The Universe" },
      { label: "Let It Be", value: "Let It Be" },
      { label: "Get Back", value: "Get Back" },
    ],
  },
];
</script>

<template>
  <YpSelect
    v-model="value"
    :options="options"
    filterable
    clearable
    placeholder="按分组选择"
    style="width: 320px"
  />
</template>
