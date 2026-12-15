<script setup lang="ts">
import { ref } from "vue";
const val = ref("日");
</script>

<template>
  <div class="demo-seg">
    <YpSegmented v-model="val" size="lg" :options="['日', '周', '月', '年']" />
    <YpSegmented v-model="val" :options="['日', '周', '月', '年']" />
    <YpSegmented v-model="val" size="sm" :options="['日', '周', '月', '年']" />
  </div>
</template>
<style scoped>
.demo-seg {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}
</style>
