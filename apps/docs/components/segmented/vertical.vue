<script setup lang="ts">
import { ref } from "vue";
const val = ref("list");
const opts = [
  { label: "列表", value: "list", icon: "☰" },
  { label: "看板", value: "kanban", icon: "▦" },
  { label: "日历", value: "calendar", icon: "▦" },
];
</script>

<template>
  <div class="demo-seg">
    <YpSegmented v-model="val" vertical :options="opts" />
    <YpSegmented
      v-model="val"
      direction="vertical"
      shape="round"
      :options="opts"
    />
  </div>
</template>
<style scoped>
.demo-seg {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  align-items: flex-start;
}
</style>
