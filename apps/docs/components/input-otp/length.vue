<script setup lang="ts">
import { ref } from "vue";
const four = ref("");
const eight = ref("");
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 16px">
    <YpInputOTP v-model="four" :length="4" />
    <YpInputOTP v-model="eight" :length="8" />
  </div>
</template>
