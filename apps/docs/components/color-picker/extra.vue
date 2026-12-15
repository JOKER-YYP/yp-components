<script setup lang="ts">
import { ref } from "vue";
const color = ref("#1a66ff");
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 16px">
    <div style="display: flex; align-items: center; gap: 12px">
      <span style="font-size: 13px; color: var(--vp-c-text-2)">disabled</span>
      <YpColorPicker v-model="color" disabled show-text />
    </div>
    <div style="display: flex; align-items: center; gap: 12px">
      <span style="font-size: 13px; color: var(--vp-c-text-2)">borderless</span>
      <YpColorPicker v-model="color" borderless show-text />
    </div>
    <div style="display: flex; align-items: center; gap: 12px">
      <span style="font-size: 13px; color: var(--vp-c-text-2)">hover 触发</span>
      <YpColorPicker v-model="color" trigger="hover" />
    </div>
  </div>
</template>
