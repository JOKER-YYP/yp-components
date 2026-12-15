<script setup lang="ts">
import { ref } from "vue";
const targetKeys = ref<Array<string | number>>([]);
const dataSource = [
  { key: "a", title: "备选 A" },
  { key: "b", title: "备选 B" },
  { key: "c", title: "备选 C" },
  { key: "d", title: "备选 D" },
];
</script>

<template>
  <YpTransfer
    v-model="targetKeys"
    :data-source="dataSource"
    one-way
    :titles="['候选池', '已分配']"
    :operations="['加入', '']"
  />
</template>
