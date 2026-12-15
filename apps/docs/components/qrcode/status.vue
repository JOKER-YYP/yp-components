<script setup lang="ts">
function onRefresh() {
  console.log("refresh qrcode");
}
</script>

<template>
  <YpSpace wrap>
    <YpQRCode value="https://yp-ui.dev" status="loading" />
    <YpQRCode value="https://yp-ui.dev" status="expired" @refresh="onRefresh" />
    <YpQRCode value="https://yp-ui.dev" status="scanned" />
  </YpSpace>
</template>
