<script setup lang="ts">
import { ref } from "vue";
const a = ref(2);
const b = ref(2);
const c = ref(2);
</script>

<template>
  <div class="demo-col">
    <YpInputNumber v-model="a" theme="column" />
    <YpInputNumber v-model="b" theme="row" />
    <YpInputNumber v-model="c" theme="normal" placeholder="normal" />
    <YpInputNumber v-model="a" round />
    <YpInputNumber v-model="a" variant="filled" />
    <YpInputNumber
      v-model="a"
      status="danger"
      tips="超出范围"
      :min="0"
      :max="5"
    />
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
