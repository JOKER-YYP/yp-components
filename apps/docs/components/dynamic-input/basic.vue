<script setup lang="ts">
import { ref } from "vue";
const list = ref(["行 1"]);
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 12px">
    <YpDynamicInput v-model="list" clearable />
    <div style="font-size: 13px; color: var(--vp-c-text-2)">
      共 {{ list.length }} 项
    </div>
  </div>
</template>
