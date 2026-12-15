<script setup lang="ts">
const items = [
  { content: "主色节点", type: "primary" as const, timestamp: "09:00" },
  { content: "成功节点", type: "success" as const, timestamp: "10:00" },
  { content: "警告节点", type: "warning" as const, timestamp: "11:00" },
  { content: "错误节点", type: "error" as const, timestamp: "12:00" },
  { content: "自定义色", color: "#8b5cf6", timestamp: "13:00", hollow: true },
];
</script>

<template><YpTimeline :items="items" /></template>
