<script setup lang="ts">
import { ref } from "vue";
const single = ref<string | number | null>(null);
const multiple = ref<Array<string | number>>(["norwegian-wood"]);
const options = [
  {
    value: "rubber-soul",
    label: "Rubber Soul",
    children: [
      { value: "drive-my-car", label: "Drive My Car" },
      { value: "norwegian-wood", label: "Norwegian Wood" },
      { value: "you-wont-see-me", label: "You Won't See Me" },
    ],
  },
  {
    value: "help",
    label: "Help!",
    children: [
      { value: "help-title", label: "Help!" },
      { value: "the-night-before", label: "The Night Before" },
    ],
  },
];
</script>

<template>
  <div class="demo-col">
    <YpTreeSelect
      v-model="single"
      :options="options"
      filterable
      clearable
      default-expand-all
      placeholder="请选择"
      style="max-width: 280px"
    />
    <YpTreeSelect
      v-model="multiple"
      :options="options"
      multiple
      filterable
      clearable
      default-expand-all
      placeholder="请选择"
      style="max-width: 280px"
    />
  </div>
</template>
<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>
