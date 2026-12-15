<script setup lang="ts">
import { ref } from "vue";
const value = ref<string | number | null>("drive-my-car");
const options = [
  {
    value: "rubber-soul",
    label: "Rubber Soul",
    children: [
      { value: "drive-my-car", label: "Drive My Car" },
      { value: "norwegian-wood", label: "Norwegian Wood" },
      { value: "you-wont-see-me", label: "You Won't See Me" },
      { value: "nowhere-man", label: "Nowhere Man" },
    ],
  },
  {
    value: "help",
    label: "Help!",
    children: [
      { value: "help-title", label: "Help!" },
      { value: "the-night-before", label: "The Night Before" },
      {
        value: "youve-got-to-hide",
        label: "You've Got to Hide Your Love Away",
      },
    ],
  },
];
</script>

<template>
  <YpTreeSelect
    v-model="value"
    :options="options"
    show-line
    default-expand-all
    style="max-width: 280px"
  />
</template>
