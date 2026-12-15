<script setup lang="ts">
import { ref } from "vue";
const value = ref("123");
const custom = ref("456");
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 16px">
    <div>
      <div
        style="margin-bottom: 8px; font-size: 13px; color: var(--vp-c-text-2)"
      >
        mask
      </div>
      <YpInputOTP v-model="value" mask />
      <div style="margin-top: 8px; font-size: 13px; color: var(--vp-c-text-2)">
        值：{{ value }}
      </div>
    </div>
    <div>
      <div
        style="margin-bottom: 8px; font-size: 13px; color: var(--vp-c-text-2)"
      >
        mask="*"（Ant）
      </div>
      <YpInputOTP v-model="custom" mask="*" />
    </div>
  </div>
</template>
