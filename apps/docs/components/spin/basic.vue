<template>
  <YpSpin :spinning="loading"> <div class="box">内容区域</div> </YpSpin>
  <YpButton style="margin-top: 12px" @click="loading = !loading"
    >切换 loading</YpButton
  >
</template>
<script setup lang="ts">
import { ref } from "vue";
const loading = ref(true);
</script>
<style scoped>
.box {
  padding: 40px 24px;
  border: 1px dashed var(--yp-color-border);
  border-radius: 8px;
  min-height: 80px;
}
</style>
