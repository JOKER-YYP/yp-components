<script setup lang="ts">
const items = [
  { content: "创建订单", time: "2024-01-01 10:00" },
  { content: "仓库拣货", time: "2024-01-01 12:30" },
  { content: "已发货", time: "2024-01-01 14:20", type: "success" as const },
];
</script>

<template><YpTimeline :items="items" /></template>
