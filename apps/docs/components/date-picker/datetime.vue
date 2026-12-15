<template>
  <YpDatePicker
    v-model="value"
    type="datetime"
    clearable
    placeholder="请选择日期"
  />
</template>
<script setup lang="ts">
import { ref } from "vue";
const value = ref<string | null>(null);
</script>
