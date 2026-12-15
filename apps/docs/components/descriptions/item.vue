<script setup lang="ts">
const items = [
  { label: "姓名", content: "张三" },
  { label: "手机号", content: "139****0609" },
  { label: "地区", content: "中国腾讯总部" },
  { label: "地址", content: "深圳市南山区企鹅岛 D1 4A 邮寄中心", span: 2 },
];
</script>

<template>
  <YpDescriptions title="items 配置" bordered :column="3" :items="items" />
</template>
