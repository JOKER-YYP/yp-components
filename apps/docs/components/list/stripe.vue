<script setup lang="ts">
const items = [
  { key: 1, title: "列表内容一", description: "斑马纹列表" },
  { key: 2, title: "列表内容二", description: "斑马纹列表" },
  { key: 3, title: "列表内容三", description: "斑马纹列表" },
  { key: 4, title: "列表内容四", description: "斑马纹列表" },
];
</script>

<template>
  <YpList header="斑马纹" bordered stripe :data-source="items" />
</template>
