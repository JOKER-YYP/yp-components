<script setup lang="ts">
import { ref } from "vue";
import type { ScrollbarTrigger } from "yp-shared";
const mode = ref<ScrollbarTrigger>("hover");
const options = [
  { label: "hover", value: "hover" },
  { label: "always", value: "always" },
  { label: "hide", value: "hide" },
];
</script>

<template>
  <div class="sb-trigger">
    <label>
      显示时机
      <YpSelect
        v-model="mode"
        :options="options"
        size="small"
        style="width: 120px"
      />
    </label>
    <YpScrollbar height="160px" :trigger="mode">
      <p v-for="i in 16" :key="i" class="sb-item">行 {{ i }}</p>
    </YpScrollbar>
  </div>
</template>
<style scoped>
.sb-trigger {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.sb-trigger label {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: var(--yp-color-text-secondary, #666);
}
.sb-item {
  margin: 8px 12px;
  padding: 10px 12px;
  border-radius: 6px;
  background: color-mix(
    in srgb,
    var(--yp-color-primary, #1677ff) 10%,
    transparent
  );
  color: var(--yp-color-primary, #1677ff);
}
</style>
