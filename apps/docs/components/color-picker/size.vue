<script setup lang="ts">
import { ref } from "vue";
const color = ref("#409EFF");
</script>

<template>
  <div style="display: flex; align-items: center; gap: 16px">
    <YpColorPicker v-model="color" size="lg" />
    <YpColorPicker v-model="color" />
    <YpColorPicker v-model="color" size="sm" />
  </div>
</template>
