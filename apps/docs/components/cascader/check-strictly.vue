<script setup lang="ts">
import { ref } from "vue";
import { regionOptions } from "./options";
const path = ref<Array<string | number>>(["zhejiang"]);
</script>

<template>
  <div class="demo-col">
    <p class="demo-note">
      <code>change-on-select</code> /
      <code>check-strictly</code>：可选中任意一级。
    </p>
    <YpCascader
      v-model="path"
      :options="regionOptions"
      change-on-select
      clearable
      placeholder="可选任意一级"
      style="width: 280px"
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
