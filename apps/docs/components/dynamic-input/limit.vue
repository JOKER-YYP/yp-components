<script setup lang="ts">
import { ref } from "vue";
const list = ref(["A", "B"]);
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 16px">
    <YpDynamicInput
      v-model="list"
      :min="1"
      :max="4"
      show-sort-button
      clearable
      create-button-text="继续添加"
    />
    <YpDynamicInput v-model="list" disabled placeholder="禁用" />
  </div>
</template>
