<script setup lang="ts">
import { ref } from "vue";
const val = ref("a");
const opts = [
  { label: "选项甲", value: "a" },
  { label: "选项乙", value: "b", disabled: true },
  { label: "选项丙", value: "c" },
];
</script>

<template>
  <div class="demo-seg">
    <YpSegmented v-model="val" block :options="opts" />
    <YpSegmented v-model="val" disabled :options="opts" />
  </div>
</template>
<style scoped>
.demo-seg {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>
