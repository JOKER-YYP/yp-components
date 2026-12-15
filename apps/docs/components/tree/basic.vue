<script setup lang="ts">
import { basicTreeData } from "./options";
</script>

<template>
  <YpTree
    :tree-data="basicTreeData"
    default-expand-all
    style="max-width: 360px"
  />
</template>
