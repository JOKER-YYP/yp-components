<script setup lang="ts">
import { ref } from "vue";
const list = ref([
  { key: "name", value: "YP" },
  { key: "version", value: "0.1.0" },
]);
</script>

<template>
  <YpDynamicInput
    v-model="list"
    preset="pair"
    key-placeholder="属性名"
    value-placeholder="属性值"
    clearable
    create-button-text="添加属性"
  />
</template>
