<template>
  <YpPagination
    v-model:current="page"
    :total="200"
    background
    :pager-count="9"
  />
</template>
<script setup lang="ts">
import { ref } from "vue";
const page = ref(5);
</script>
