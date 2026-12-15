<script setup lang="ts">
import { ref } from "vue";
const tags = ref(["A", "B"]);
</script>

<template>
  <YpInputTag v-model="tags" :max="3" style="max-width: 360px" />
</template>
