<script setup lang="ts">
import { ref } from "vue";
const targetKeys = ref<Array<string | number>>([1, 4]);
const data = Array.from({ length: 12 }).map((_, i) => ({
  key: i + 1,
  label: `选项 ${i + 1}`,
  disabled: i === 2,
}));
</script>

<template>
  <YpTransfer
    v-model="targetKeys"
    :data="data"
    filterable
    filter-placeholder="搜索选项"
    :titles="['待选', '已选']"
  />
</template>
