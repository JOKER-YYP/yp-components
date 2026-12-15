<script setup lang="ts">
import { ref } from "vue";
const tags = ref(["Vue", "React", "Angular"]);
</script>

<template>
  <YpInputTag v-model="tags" clearable style="max-width: 360px" />
</template>
