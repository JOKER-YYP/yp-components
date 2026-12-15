<script setup lang="ts">
import { ref } from "vue";
import { regionOptions } from "./options";
const path = ref<Array<string | number>>([]);
</script>

<template>
  <div class="demo-col">
    <YpCascader
      v-model="path"
      :options="regionOptions"
      clearable
      placeholder="请选择地区"
      style="width: 280px"
    />
    <p class="demo-value">
      当前值：{{ path.length ? JSON.stringify(path) : "空" }}
    </p>
  </div>
</template>
<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.demo-value {
  margin: 0;
  font-size: 13px;
  color: var(--yp-color-text-secondary, #666);
}
</style>
