<script setup lang="ts">
import { ref } from "vue";
const targetKeys = ref<Array<string | number>>(["b"]);
const dataSource = [
  { key: "a", title: "Item A" },
  { key: "b", title: "Item B" },
  { key: "c", title: "Item C" },
  { key: "d", title: "Item D" },
];
</script>

<template>
  <YpTransfer
    v-model="targetKeys"
    :data-source="dataSource"
    :titles="['候选', '已选']"
    :button-texts="['到右边', '到左边']"
    target-order="push"
  />
</template>
