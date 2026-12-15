<script setup lang="ts">
const items = [
  { content: "已提交申请", time: "09:00" },
  { content: "部门审批中", time: "10:30", loading: true },
];
</script>

<template><YpTimeline :items="items" pending="等待终审…" /></template>
