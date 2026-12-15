<script setup lang="ts">
import { ref } from "vue";
const val = ref(40);
</script>

<template>
  <YpSlider
    v-model="val"
    show-input
    :format-tooltip="(v) => `${v}%`"
    style="max-width: 360px"
  />
</template>
