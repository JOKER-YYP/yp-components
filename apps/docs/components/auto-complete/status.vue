<script setup lang="ts">
import { ref } from "vue";
const text = ref("");
const options = [{ value: "Alpha" }, { value: "Beta" }, { value: "Gamma" }];
</script>

<template>
  <div class="demo-col">
    <YpAutoComplete
      v-model="text"
      :options="options"
      status="error"
      placeholder="error"
      style="max-width: 280px"
    />
    <YpAutoComplete
      v-model="text"
      :options="options"
      status="warning"
      placeholder="warning"
      style="max-width: 280px"
    />
  </div>
</template>
<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}
</style>
