<template>
  <div class="stack">
    <YpPagination v-model:current="page" :total="120" simple />
    <YpPagination v-model:current="page2" :total="120" theme="simple" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
const page = ref(3);
const page2 = ref(5);
</script>
<style scoped>
.stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>
