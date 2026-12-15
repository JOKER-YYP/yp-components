<script setup lang="ts">
import { ref } from "vue";
import { regionOptions } from "./options";
const paths = ref<Array<Array<string | number>>>([
  ["zhejiang", "hangzhou", "xihu"],
  ["jiangsu", "nanjing", "xuanwu"],
]);
</script>

<template>
  <div class="demo-col">
    <YpCascader
      v-model="paths"
      :options="regionOptions"
      multiple
      clearable
      :max-tag-count="2"
      placeholder="多选地区"
      style="width: 100%; max-width: 420px"
    />
    <YpCascader
      v-model="paths"
      :options="regionOptions"
      multiple
      filterable
      clearable
      placeholder="多选 + 可搜索"
      style="width: 100%; max-width: 420px"
    />
  </div>
</template>
<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
  align-items: flex-start;
}
</style>
