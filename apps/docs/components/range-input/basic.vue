<script setup lang="ts">
import { ref } from "vue";
const range = ref<[string, string]>(["", ""]);
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 12px">
    <YpRangeInput v-model="range" />
    <div style="font-size: 13px; color: var(--vp-c-text-2)">
      当前值：{{ range[0] || "—" }} ~ {{ range[1] || "—" }}
    </div>
  </div>
</template>
