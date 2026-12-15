<script setup lang="ts">
import { ref } from "vue";
import { customFieldOptions } from "./options";
const path = ref<Array<string | number>>([]);
</script>

<template>
  <div class="demo-col">
    <p class="demo-note">
      <code>label-field</code> / <code>value-field</code> /
      <code>children-field</code> （也可用 <code>fieldNames</code> /
      <code>keys</code>）。
    </p>
    <YpCascader
      v-model="path"
      :options="customFieldOptions"
      label-field="whateverLabel"
      value-field="whateverValue"
      children-field="whateverChildren"
      clearable
      placeholder="自定义字段"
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
