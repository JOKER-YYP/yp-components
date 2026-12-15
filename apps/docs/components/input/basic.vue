<script setup lang="ts">
import { ref } from "vue";
const val = ref("Hello YP");
</script>

<template>
  <div class="demo-col">
    <YpInput v-model="val" placeholder="请输入" clearable />
    <YpInput v-model="val" size="sm" placeholder="小尺寸" clearable />
    <YpInput v-model="val" size="lg" placeholder="大尺寸" clearable />
    <YpInput v-model="val" disabled placeholder="禁用" />
    <YpInput v-model="val" readonly placeholder="只读" />
  </div>
</template>
<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
  width: 100%;
  max-width: 360px;
}
.demo-col :deep(.yp-input-wrap) {
  width: 100%;
}
</style>
