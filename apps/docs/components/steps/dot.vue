<script setup lang="ts">
const items = [
  { title: "已完成的步骤", description: "这里是提示文字" },
  { title: "进行中的步骤", description: "这里是提示文字" },
  { title: "未进行的步骤", description: "这里是提示文字" },
  { title: "未进行的步骤", description: "这里是提示文字" },
];
</script>

<template>
  <div class="demo-dot">
    <YpSteps
      theme="dot"
      direction="vertical"
      :current="1"
      :items="items"
      class="demo-dot__col"
    />
    <YpSteps
      theme="dot"
      direction="vertical"
      sequence="reverse"
      :current="1"
      :items="items"
      class="demo-dot__col"
    />
  </div>
</template>
<style scoped>
.demo-dot {
  display: flex;
  flex-wrap: wrap;
  gap: 48px;
}
.demo-dot__col {
  width: 220px;
}
</style>
