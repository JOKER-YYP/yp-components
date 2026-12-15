<script setup lang="ts">
import { ref } from "vue";
import { regionOptions } from "./options";
const path = ref<Array<string | number>>([]);
</script>

<template>
  <div class="demo-col">
    <p class="demo-note">
      <code>expand-trigger="hover"</code>：悬停展开下一级。
    </p>
    <YpCascader
      v-model="path"
      :options="regionOptions"
      expand-trigger="hover"
      clearable
      placeholder="悬停展开"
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
