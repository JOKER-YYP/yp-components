<script setup lang="ts">
import { ref } from "vue";
const a = ref("");
const b = ref("");
const c = ref("");
const d = ref("");
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 16px">
    <div>
      <div
        style="margin-bottom: 8px; font-size: 13px; color: var(--vp-c-text-2)"
      >
        outlined
      </div>
      <YpInputOTP v-model="a" type="outlined" />
    </div>
    <div>
      <div
        style="margin-bottom: 8px; font-size: 13px; color: var(--vp-c-text-2)"
      >
        filled
      </div>
      <YpInputOTP v-model="b" type="filled" />
    </div>
    <div>
      <div
        style="margin-bottom: 8px; font-size: 13px; color: var(--vp-c-text-2)"
      >
        underlined
      </div>
      <YpInputOTP v-model="c" type="underlined" />
    </div>
    <div>
      <div
        style="margin-bottom: 8px; font-size: 13px; color: var(--vp-c-text-2)"
      >
        borderless（Ant variant）
      </div>
      <YpInputOTP v-model="d" variant="borderless" />
    </div>
  </div>
</template>
