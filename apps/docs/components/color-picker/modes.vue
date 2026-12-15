<script setup lang="ts">
import { ref } from "vue";
const color = ref("#18A058");
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 12px">
    <YpColorPicker
      v-model="color"
      :modes="['hex', 'rgb', 'hsl', 'hsv']"
      show-alpha
      show-preview
      :actions="['clear', 'confirm']"
      :swatches="['#18A058', '#2080F0', '#F0A020', '#D03050']"
    />
    <div style="font-size: 13px; color: var(--vp-c-text-2)">
      当前值：{{ color }}
    </div>
  </div>
</template>
