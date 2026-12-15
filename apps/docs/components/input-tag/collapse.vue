<script setup lang="ts">
import { ref } from "vue";
const tags = ref(["Vue", "React", "Angular", "Svelte", "Solid"]);
</script>

<template>
  <YpInputTag
    v-model="tags"
    collapse-tags
    collapse-tags-tooltip
    :max-collapse-tags="2"
    clearable
    style="max-width: 360px"
  />
</template>
