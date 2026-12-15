<script setup lang="ts">
import { ref } from "vue";
const text = ref("Beijing");
const options = [{ value: "Beijing" }, { value: "Boston" }];
</script>

<template>
  <div class="demo-col">
    <YpAutoComplete
      v-model="text"
      :options="options"
      size="sm"
      style="max-width: 280px"
    />
    <YpAutoComplete
      :options="options"
      disabled
      placeholder="禁用"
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
