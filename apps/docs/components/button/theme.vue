<template>
  <div class="demo-col">
    <div v-for="item in themes" :key="item" class="demo-row">
      <YpButton :theme="item" variant="base">填充按钮</YpButton>
      <YpButton :theme="item" variant="outline">描边按钮</YpButton>
      <YpButton :theme="item" variant="dashed">虚框按钮</YpButton>
      <YpButton :theme="item" variant="text">文字按钮</YpButton>
    </div>
  </div>
</template>
<script setup lang="ts">
import type { ButtonTheme } from "yp-shared";
const themes: ButtonTheme[] = [
  "default",
  "primary",
  "danger",
  "warning",
  "success",
  "info",
];
</script>
