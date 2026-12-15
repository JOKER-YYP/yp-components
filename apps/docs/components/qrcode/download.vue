<script setup lang="ts">
import { ref } from "vue";
const qrRef = ref<{
  download: (name?: string) => void;
  toDataURL: () => string;
} | null>(null);
function download() {
  qrRef.value?.download("yp-qrcode.png");
}
</script>

<template>
  <div class="qr-dl">
    <YpQRCode ref="qrRef" value="https://yp-ui.dev" :size="140" />
    <YpButton type="primary" @click="download">下载二维码</YpButton>
  </div>
</template>
<style scoped>
.qr-dl {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}
</style>
