<script setup lang="ts">
import { ref } from "vue";
const score = ref(3);
const score2 = ref(4);
</script>

<template>
  <div class="demo-col">
    <YpRate
      v-model="score"
      :colors="['#99A9BF', '#F7BA2A', '#FF9900']"
      :low-threshold="2"
      :high-threshold="4"
      show-text
    />
    <YpRate
      v-model="score2"
      character="好"
      color="#1a66ff"
      :tooltips="['1', '2', '3', '4', '5']"
      :gap="10"
    />
  </div>
</template>
<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
  align-items: flex-start;
}
</style>
