<script setup lang="ts">
import { ref } from "vue";
import { basicTreeData } from "./options";
const pattern = ref("");
</script>

<template>
  <div style="max-width: 360px">
    <YpInput
      v-model="pattern"
      placeholder="输入关键字过滤"
      clearable
      style="margin-bottom: 12px"
    />
    <YpTree :tree-data="basicTreeData" default-expand-all :pattern="pattern" />
  </div>
</template>
