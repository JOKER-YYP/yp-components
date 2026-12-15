<script setup lang="ts">
import { ref } from "vue";
const val = ref("Daily");
const opts = ["Daily", "Weekly", "Monthly"];
</script>

<template>
  <div class="demo-seg">
    <YpSegmented v-model="val" shape="round" :options="opts" />
    <YpSegmented v-model="val" shape="round" block :options="opts" />
  </div>
</template>
<style scoped>
.demo-seg {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>
