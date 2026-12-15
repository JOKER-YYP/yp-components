<script setup lang="ts">
import { ref } from "vue";
const value = ref<Array<string | number>>([
  "song1",
  "song2",
  "song4",
  "song5",
  "song6",
]);
const options = [
  { value: "song1", label: "Drive My Car" },
  { value: "song2", label: "Norwegian Wood" },
  { value: "song4", label: "Nowhere Man" },
  { value: "song5", label: "Think For Yourself" },
  { value: "song6", label: "The Word" },
  { value: "song7", label: "Michelle" },
  { value: "song9", label: "Girl" },
];
</script>

<template>
  <div class="demo-col">
    <div class="demo-item">
      <span class="demo-label">max-tag-count = 2</span>
      <YpSelect
        v-model="value"
        :options="options"
        multiple
        :max-tag-count="2"
        clearable
        style="width: 100%; max-width: 420px"
      />
    </div>
    <div class="demo-item">
      <span class="demo-label">collapse-tags（折叠为 +N）</span>
      <YpSelect
        v-model="value"
        :options="options"
        multiple
        collapse-tags
        clearable
        style="width: 100%; max-width: 420px"
      />
    </div>
  </div>
</template>
<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.demo-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.demo-label {
  font-size: 13px;
  color: var(--yp-color-text-secondary, #666);
}
</style>
