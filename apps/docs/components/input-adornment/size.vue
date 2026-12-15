<script setup lang="ts">
import { ref } from "vue";
const v = ref("");
</script>

<template>
  <div
    style="display: flex; flex-direction: column; gap: 16px; max-width: 420px"
  >
    <YpInputAdornment prepend="http://" append=".com" size="lg" block>
      <YpInput v-model="v" size="lg" placeholder="大尺寸" block />
    </YpInputAdornment>
    <YpInputAdornment prepend="http://" append=".com" block>
      <YpInput v-model="v" placeholder="默认" block />
    </YpInputAdornment>
    <YpInputAdornment prepend="http://" append=".com" size="sm" block>
      <YpInput v-model="v" size="sm" placeholder="小尺寸" block />
    </YpInputAdornment>
  </div>
</template>
