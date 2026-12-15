<script setup lang="ts">
import { ref } from "vue";
const value = ref<Array<string | number>>([]);
const options = [
  { value: "song1", label: "Drive My Car" },
  { value: "song2", label: "Norwegian Wood" },
  { value: "song4", label: "Nowhere Man" },
  { value: "song5", label: "Think For Yourself" },
];
</script>

<template>
  <div class="demo-col">
    <p class="demo-note">
      <code>tag</code>：可过滤并创建新选项（亦可用 <code>allow-create</code>）。
    </p>
    <YpSelect
      v-model="value"
      :options="options"
      multiple
      filterable
      tag
      clearable
      placeholder="输入后回车或点选创建"
      style="width: 100%; max-width: 420px"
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
