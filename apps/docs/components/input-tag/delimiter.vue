<script setup lang="ts">
import { ref } from "vue";
const tags = ref<string[]>([]);
</script>

<template>
  <YpInputTag
    v-model="tags"
    delimiter=","
    placeholder="用逗号或回车添加"
    style="max-width: 360px"
  />
</template>
