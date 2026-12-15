<script setup lang="ts">
import { fieldTreeData } from "./options";
const fieldNames = { key: "id", label: "name", children: "nodes" };
</script>

<template>
  <YpTree
    :data="fieldTreeData"
    :field-names="fieldNames"
    default-expand-all
    style="max-width: 360px"
  />
</template>
