<script setup lang="ts">
import { ref } from "vue";
const large = ref(0);
const medium = ref(0);
const small = ref(0);
</script>

<template>
  <div class="demo-col">
    <YpRate v-model="large" size="large" />
    <YpRate v-model="medium" size="middle" />
    <YpRate v-model="small" size="small" />
  </div>
</template>
<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
  align-items: flex-start;
}
</style>
