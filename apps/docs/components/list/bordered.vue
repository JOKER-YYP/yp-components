<script setup lang="ts">
const items = [
  { key: 1, title: "列表内容一", description: "列表内容描述" },
  { key: 2, title: "列表内容二", description: "列表内容描述" },
  { key: 3, title: "列表内容三", description: "列表内容描述" },
];
</script>

<template>
  <YpList header="带边框列表" bordered footer="共 3 条" :data-source="items" />
</template>
