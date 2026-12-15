<script setup lang="ts">
import { ref } from "vue";
const value = ref<string | number | null>("apple");
const options = [
  {
    value: "fruits",
    label: "水果",
    children: [
      { value: "apple", label: "苹果" },
      { value: "banana", label: "香蕉" },
    ],
  },
  { value: "veg", label: "蔬菜" },
];
</script>

<template>
  <YpTreeSelect
    v-model="value"
    :options="options"
    clearable
    filterable
    default-expand-all
    style="max-width: 280px"
  />
</template>
