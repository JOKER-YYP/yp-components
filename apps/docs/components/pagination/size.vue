<template>
  <div class="stack">
    <YpPagination v-model:current="page" :total="100" size="sm" background />
    <YpPagination v-model:current="page" :total="100" size="md" background />
    <YpPagination v-model:current="page" :total="100" size="lg" background />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
const page = ref(2);
</script>
<style scoped>
.stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>
