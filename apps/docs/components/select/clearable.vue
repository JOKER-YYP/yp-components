<script setup lang="ts">
import { ref } from "vue";
const value = ref<string | number | null>("song1");
const multi = ref<Array<string | number>>(["song1", "song2"]);
const options = [
  { value: "song1", label: "Drive My Car" },
  { value: "song2", label: "Norwegian Wood" },
  { value: "song4", label: "Nowhere Man" },
];
</script>

<template>
  <div class="demo-row">
    <YpSelect
      v-model="value"
      :options="options"
      clearable
      placeholder="可清空"
      style="width: 240px"
    />
    <YpSelect
      v-model="multi"
      :options="options"
      multiple
      clearable
      placeholder="多选可清空"
      style="width: 280px"
    />
  </div>
</template>
<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
</style>
