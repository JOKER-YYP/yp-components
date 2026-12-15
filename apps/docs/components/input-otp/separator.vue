<script setup lang="ts">
import { ref } from "vue";
const a = ref("");
const b = ref("");
const c = ref("");
function dashSep(index: number) {
  return index === 2 ? "-" : "";
}
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 16px">
    <YpInputOTP v-model="a" separator="/" />
    <YpInputOTP v-model="b" :length="6" :separator="dashSep" />
    <YpInputOTP v-model="c"> <template #separator>•</template> </YpInputOTP>
  </div>
</template>
