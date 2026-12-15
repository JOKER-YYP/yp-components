<script setup lang="ts">
const items = [
  { title: "首页", href: "/" },
  { title: "列表", href: "/list" },
  { title: "详情" },
];
</script>

<template>
  <div class="demo-bc">
    <YpBreadcrumb :items="items" />
    <YpBreadcrumb
      :options="[
        { content: '页面1' },
        { content: '页面2' },
        { content: '页面3', href: 'https://tdesign.tencent.com/' },
      ]"
    />
  </div>
</template>
<style scoped>
.demo-bc {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>
