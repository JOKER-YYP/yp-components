<template>
  <div class="demo-col">
    <div v-for="item in sizes" :key="item" class="demo-row">
      <YpButton theme="primary" :size="item" variant="base">填充按钮</YpButton>
      <YpButton :size="item" variant="outline">描边按钮</YpButton>
      <YpButton :size="item" variant="dashed">虚框按钮</YpButton>
      <YpButton :size="item" variant="text">文字按钮</YpButton>
    </div>
  </div>
</template>
<script setup lang="ts">
import type { ButtonSize } from "yp-shared";
const sizes: ButtonSize[] = ["sm", "md", "lg"];
</script>
