<script setup lang="ts">
import { ref } from "vue";
const tags = ref(["Vue", "React"]);
</script>

<template><YpInputTag v-model="tags" style="max-width: 360px" /></template>
