<script setup lang="ts">
import { ref } from "vue";
import { regionOptions } from "./options";
const path = ref<Array<string | number> | null>(null);
</script>

<template>
  <div class="demo-col">
    <p class="demo-note">
      <code>filterable</code> / <code>showSearch</code>：输入关键字过滤路径。
    </p>
    <YpCascader
      v-model="path"
      :options="regionOptions"
      filterable
      clearable
      placeholder="输入地区名搜索"
      style="width: 320px"
    />
  </div>
</template>
<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.demo-note {
  margin: 0;
  font-size: 13px;
  color: var(--yp-color-text-secondary, #666);
}
</style>
