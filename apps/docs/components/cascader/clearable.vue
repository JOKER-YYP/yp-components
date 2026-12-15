<script setup lang="ts">
import { ref } from "vue";
import { regionOptions } from "./options";
const path = ref<Array<string | number>>(["zhejiang", "hangzhou", "xihu"]);
</script>

<template>
  <YpCascader
    v-model="path"
    :options="regionOptions"
    clearable
    placeholder="可清空"
    style="width: 280px"
  />
</template>
