<script setup lang="ts">
const items = [
  {
    key: 1,
    title: "列表内容一",
    description: "列表内容描述列表内容描述",
    image: "https://tdesign.gtimg.com/demo/demo-image-1.png",
  },
  {
    key: 2,
    title: "列表内容二",
    description: "列表内容描述列表内容描述",
    image: "https://tdesign.gtimg.com/demo/demo-image-1.png",
  },
  {
    key: 3,
    title: "列表内容三",
    description: "列表内容描述列表内容描述",
    image: "https://tdesign.gtimg.com/demo/demo-image-1.png",
  },
];
</script>

<template><YpList header="列表标题" :data-source="items" /></template>
