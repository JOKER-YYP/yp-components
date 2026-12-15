<script setup lang="ts">
import { ref } from "vue";
const a = ref<[string, string]>(["100", "200"]);
const b = ref<[string, string]>(["", ""]);
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 16px">
    <YpRangeInput
      v-model="a"
      separator="~"
      :placeholder="['最低价', '最高价']"
      clearable
    />
    <YpRangeInput v-model="b" range-separator="到">
      <template #separator>
        <span style="color: var(--yp-color-primary)">⟷</span>
      </template>
    </YpRangeInput>
  </div>
</template>
