<script setup lang="ts">
import { ref } from "vue";
const q = ref("");
const result = ref("");
function onSearch(v: string) {
  result.value = v;
}
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 12px">
    <YpSearch v-model="q" @search="onSearch" />
    <div style="font-size: 13px; color: var(--vp-c-text-2)">
      搜索词：{{ result || "（尚未搜索）" }}
    </div>
  </div>
</template>
