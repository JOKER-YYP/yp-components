<template>
  <YpList bordered header="列表头" footer="列表尾" :data-source="items" />
</template>
<script setup lang="ts">
const items = [
  { key: 1, title: "条目 1" },
  { key: 2, title: "条目 2" },
];
</script>
