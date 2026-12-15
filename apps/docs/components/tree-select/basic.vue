<script setup lang="ts">
import { ref } from "vue";
const value = ref<string | number | null>(null);
const options = [
  {
    value: "fruits",
    label: "水果",
    children: [
      { value: "apple", label: "苹果" },
      { value: "banana", label: "香蕉" },
      { value: "orange", label: "橙子" },
    ],
  },
  {
    value: "veg",
    label: "蔬菜",
    children: [
      { value: "tomato", label: "番茄" },
      { value: "potato", label: "土豆" },
    ],
  },
];
</script>

<template>
  <YpTreeSelect
    v-model="value"
    :options="options"
    default-expand-all
    style="max-width: 280px"
  />
</template>
