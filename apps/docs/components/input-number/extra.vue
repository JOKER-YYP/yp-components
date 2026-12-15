<script setup lang="ts">
import { ref } from "vue";
const precise = ref(1.2);
const plain = ref(5);
const money = ref(1280);
</script>

<template>
  <div class="demo-col">
    <YpInputNumber v-model="precise" :step="0.1" :precision="1" />
    <YpInputNumber v-model="plain" :controls="false" placeholder="无控制钮" />
    <YpInputNumber v-model="money" clearable>
      <template #prefix>¥</template>
    </YpInputNumber>
  </div>
</template>
<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}
</style>
