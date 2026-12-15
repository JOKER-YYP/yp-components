<script setup lang="ts">
import { ref } from "vue";
const a = ref("213");
const a2 = ref("");
const b = ref("");
const c = ref("Ant Design");
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 16px">
    <YpSearch
      v-model="a"
      :enter-button="false"
      clearable
      placeholder="左侧搜索图标"
    />
    <YpSearch
      v-model="a2"
      :enter-button="false"
      icon-placement="right"
      clearable
      placeholder="右侧搜索图标"
    />
    <YpSearch v-model="b" enter-button clearable placeholder="默认搜索按钮" />
    <YpSearch v-model="c" enter-button="Search" clearable />
  </div>
</template>
