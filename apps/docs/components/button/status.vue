<template>
  <div class="demo-row">
    <YpButton disabled>填充按钮</YpButton>
    <YpButton theme="primary" loading>加载中</YpButton>
    <YpButton theme="primary" :loading="pending" @click="trigger">
      {{ pending ? "提交中" : "点击加载" }}
    </YpButton>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
const pending = ref(false);
function trigger() {
  pending.value = true;
  window.setTimeout(() => {
    pending.value = false;
  }, 2000);
}
</script>
