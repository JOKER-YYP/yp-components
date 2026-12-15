<script setup lang="ts">
import { ref } from "vue";
const q = ref("");
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 12px">
    <YpSearch v-model="q" size="lg" enter-button />
    <YpSearch v-model="q" enter-button />
    <YpSearch v-model="q" size="sm" enter-button />
  </div>
</template>
