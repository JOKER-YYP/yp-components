<script setup lang="ts">
import { ref } from "vue";
const color = ref("rgba(19, 206, 102, 0.8)");
</script>

<template>
  <div style="display: flex; align-items: center; gap: 12px">
    <YpColorPicker v-model="color" show-alpha show-text color-format="rgb" />
    <span style="font-size: 13px; color: var(--vp-c-text-2)">{{ color }}</span>
  </div>
</template>
