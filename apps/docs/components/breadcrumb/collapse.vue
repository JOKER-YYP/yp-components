<script setup lang="ts">
const items = [
  { title: "页面1", href: "/" },
  { title: "页面2", href: "/2" },
  { title: "页面3", href: "/3" },
  { title: "页面4", href: "/4" },
  { title: "页面5", href: "/5" },
  { title: "页面6", href: "/6" },
  { title: "页面7（禁用）", disabled: true },
  { title: "页面8" },
];
</script>

<template>
  <div class="demo-bc">
    <YpBreadcrumb
      :items="items"
      :max-items="5"
      :items-before-collapse="2"
      :items-after-collapse="1"
    />
    <YpBreadcrumb
      :options="items"
      :max-items="4"
      :items-before-collapse="1"
      :items-after-collapse="1"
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
