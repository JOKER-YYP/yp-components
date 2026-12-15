<script setup lang="ts">
import { ref } from "vue";
const q = ref("");
const loading = ref(false);
function onSearch(v: string) {
  loading.value = true;
  window.setTimeout(() => {
    loading.value = false;
    q.value = v;
  }, 1200);
}
</script>

<template>
  <YpSearch
    v-model="q"
    :loading="loading"
    clearable
    placeholder="点击搜索查看 loading"
    @search="onSearch"
  />
</template>
