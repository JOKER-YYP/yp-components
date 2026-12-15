<script setup lang="ts">
import { ref } from "vue";
const text = ref("https://yp-ui.dev");
</script>

<template>
  <div class="qr-basic">
    <YpQRCode :value="text || '-'" />
    <YpInput
      v-model="text"
      placeholder="输入链接或文本"
      style="max-width: 320px"
    />
  </div>
</template>
<style scoped>
.qr-basic {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}
</style>
