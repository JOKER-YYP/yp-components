<script setup lang="ts">
import { ref } from "vue";
import type { QRCodeErrorLevel } from "yp-shared";
const level = ref<QRCodeErrorLevel>("M");
const levels: QRCodeErrorLevel[] = ["L", "M", "Q", "H"];
</script>

<template>
  <div class="qr-level">
    <YpRadioGroup v-model="level" option-type="button" size="sm">
      <YpRadioButton v-for="l in levels" :key="l" :value="l">{{
        l
      }}</YpRadioButton>
    </YpRadioGroup>
    <YpQRCode
      :error-level="level"
      value="https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg"
    />
  </div>
</template>
<style scoped>
.qr-level {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 14px;
}
</style>
