<script setup lang="ts">
import { ref } from "vue";
const value = ref<string | number | null>(null);
const options = Array.from({ length: 1000 }, (_, i) => ({
  value: `opt-${i}`,
  label: `Option ${i}`,
}));
</script>

<template>
  <div class="demo-col">
    <p class="demo-note">
      大量选项时可配合 <code>filterable</code> 与 <code>max-height</code>
    </p>
    <YpSelect
      v-model="value"
      :options="options"
      filterable
      clearable
      :max-height="256"
      placeholder="从 1000 项中搜索"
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
