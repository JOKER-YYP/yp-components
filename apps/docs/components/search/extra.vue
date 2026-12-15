<script setup lang="ts">
import { ref } from "vue";
const q = ref("禁用内容");
const round = ref("");
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 16px">
    <YpSearch v-model="q" disabled enter-button />
    <YpSearch
      v-model="round"
      round
      clearable
      enter-button="查一下"
      placeholder="圆角搜索"
    />
    <YpSearch
      v-model="round"
      status="error"
      clearable
      :enter-button="false"
      placeholder="校验态 + 图标搜索"
    />
  </div>
</template>
