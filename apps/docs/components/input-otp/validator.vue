<script setup lang="ts">
import { ref } from "vue";
const num = ref("");
const letter = ref("");
const onlyNumber = (ch: string) => /^\d$/.test(ch);
const onlyLetter = (ch: string) => /^[a-zA-Z]$/.test(ch);
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 16px">
    <div>
      <div
        style="margin-bottom: 8px; font-size: 13px; color: var(--vp-c-text-2)"
      >
        仅数字（validator + inputmode）
      </div>
      <YpInputOTP v-model="num" :validator="onlyNumber" inputmode="numeric" />
    </div>
    <div>
      <div
        style="margin-bottom: 8px; font-size: 13px; color: var(--vp-c-text-2)"
      >
        仅字母（Naive allowInput）
      </div>
      <YpInputOTP v-model="letter" :allow-input="onlyLetter" />
    </div>
  </div>
</template>
