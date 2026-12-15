<script setup lang="ts">
import { ref } from "vue";
const value = ref("");
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 12px">
    <YpInputOTP v-model="value" autocomplete="one-time-code" />
    <div style="font-size: 13px; color: var(--vp-c-text-2)">
      当前值：{{ value || "（空）" }}
    </div>
  </div>
</template>
