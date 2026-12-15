<script setup lang="ts">
import { ref } from "vue";
const disabled = ref("123456");
const readonly = ref("654321");
const status = ref("");
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 16px">
    <div>
      <div
        style="margin-bottom: 8px; font-size: 13px; color: var(--vp-c-text-2)"
      >
        disabled
      </div>
      <YpInputOTP v-model="disabled" disabled />
    </div>
    <div>
      <div
        style="margin-bottom: 8px; font-size: 13px; color: var(--vp-c-text-2)"
      >
        readonly
      </div>
      <YpInputOTP v-model="readonly" readonly />
    </div>
    <div>
      <div
        style="margin-bottom: 8px; font-size: 13px; color: var(--vp-c-text-2)"
      >
        size / status
      </div>
      <div style="display: flex; flex-direction: column; gap: 12px">
        <YpInputOTP v-model="status" size="sm" status="error" />
        <YpInputOTP v-model="status" size="lg" status="warning" />
      </div>
    </div>
  </div>
</template>
