<script setup lang="ts">
import { ref } from "vue";
const color = ref("#409EFF");
const empty = ref<string | null>(null);
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 16px">
    <div style="display: flex; align-items: center; gap: 12px">
      <span style="font-size: 13px; color: var(--vp-c-text-2)">有默认值</span>
      <YpColorPicker v-model="color" show-text />
    </div>
    <div style="display: flex; align-items: center; gap: 12px">
      <span style="font-size: 13px; color: var(--vp-c-text-2)">无默认值</span>
      <YpColorPicker v-model="empty" />
    </div>
  </div>
</template>
