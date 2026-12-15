<script setup lang="ts">
import { ref } from "vue";
const size = ref<"small" | "medium" | "large">("medium");
const value = ref<string | number | null>(null);
const options = [
  { value: "song1", label: "Drive My Car" },
  { value: "song2", label: "Norwegian Wood" },
  { value: "song4", label: "Nowhere Man" },
];
</script>

<template>
  <div class="demo-col">
    <YpRadioGroup v-model="size" option-type="button" size="sm">
      <YpRadioButton value="small">small</YpRadioButton>
      <YpRadioButton value="medium">medium</YpRadioButton>
      <YpRadioButton value="large">large</YpRadioButton>
    </YpRadioGroup>
    <YpSelect
      v-model="value"
      :options="options"
      :size="size"
      placeholder="选择尺寸"
      style="width: 280px"
    />
  </div>
</template>
<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}
</style>
