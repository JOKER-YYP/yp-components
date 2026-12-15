<script setup lang="ts">
import { ref } from "vue";
const targetKeys = ref<Array<string | number>>([2]);
const dataSource = [
  { key: 1, title: "内容 1" },
  { key: 2, title: "内容 2" },
  { key: 3, title: "内容 3", disabled: true },
  { key: 4, title: "内容 4" },
  { key: 5, title: "内容 5" },
];
</script>

<template>
  <YpTransfer v-model="targetKeys" :data-source="dataSource" />
</template>
