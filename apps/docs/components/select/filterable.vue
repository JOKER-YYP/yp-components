<script setup lang="ts">
import { ref } from "vue";
const single = ref<string | number | null>(null);
const multi = ref<Array<string | number> | null>(null);
const options = [
  { value: "song1", label: "Drive My Car" },
  { value: "song2", label: "Norwegian Wood" },
  { value: "song3", label: "You Won't See" },
  { value: "song4", label: "Nowhere Man" },
  { value: "song5", label: "Think For Yourself" },
  { value: "song6", label: "The Word" },
  { value: "song7", label: "Michelle" },
  { value: "song8", label: "What goes on" },
  { value: "song9", label: "Girl" },
  { value: "song11", label: "In My Life" },
];
</script>

<template>
  <div class="demo-col">
    <div class="demo-item">
      <span class="demo-label">单选过滤</span>
      <YpSelect
        v-model="single"
        :options="options"
        filterable
        clearable
        placeholder="输入关键字过滤"
        style="width: 320px"
      />
    </div>
    <div class="demo-item">
      <span class="demo-label">多选过滤</span>
      <YpSelect
        v-model="multi"
        :options="options"
        multiple
        filterable
        clearable
        placeholder="输入关键字过滤"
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
  align-items: flex-start;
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
