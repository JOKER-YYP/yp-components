<script setup lang="ts">
import { ref } from "vue";
const q = ref("");
const amount = ref("128");
</script>

<template>
  <div
    style="display: flex; flex-direction: column; gap: 16px; max-width: 420px"
  >
    <YpInputAdornment addon-before="Https://" addon-after=".cn" block>
      <YpInput v-model="q" placeholder="别名 addonBefore / addonAfter" block />
    </YpInputAdornment>
    <YpInputAdornment block>
      <template #prepend>¥</template>
      <YpInput v-model="amount" placeholder="金额" block />
      <template #append>元</template>
    </YpInputAdornment>
  </div>
</template>
