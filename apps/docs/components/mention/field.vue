<script setup lang="ts">
import { ref } from "vue";
const text = ref("");
const fieldNames = { label: "name", value: "id", disabled: "unable" };
const options = [
  { name: "Fuphoenixes", id: "Fuphoenixes", unable: true },
  { name: "kooriookami", id: "kooriookami" },
  { name: "Jeremy", id: "Jeremy", unable: true },
  { name: "btea", id: "btea" },
];
</script>

<template>
  <YpMention
    v-model="text"
    :options="options"
    :props="fieldNames"
    placeholder="自定义字段映射"
  />
</template>
