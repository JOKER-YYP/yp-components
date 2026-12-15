<script setup lang="ts">
import { ref } from "vue";
const val = ref(1);
const opts = [
  { label: "选项一", value: 1 },
  { label: "选项二", value: 2 },
  { label: "选项三", value: 3 },
];
</script>

<template>
  <div class="demo-seg">
    <YpSegmented v-model="val" variant="primary-filled" :options="opts" />
    <YpSegmented v-model="val" variant="outline" :options="opts" />
  </div>
</template>
<style scoped>
.demo-seg {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
}
</style>
