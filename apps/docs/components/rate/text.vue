<script setup lang="ts">
import { ref } from "vue";
const score = ref(3);
const score2 = ref(3.5);
</script>

<template>
  <div class="demo-col">
    <YpRate
      v-model="score"
      show-text
      :texts="['极差', '失望', '一般', '满意', '惊喜']"
    />
    <YpRate
      v-model="score2"
      allow-half
      show-score
      score-template="{value} 分"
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
