<script setup lang="ts">
import { ref } from "vue";
const a = ref("");
const b = ref("");
const c = ref("example");
</script>

<template>
  <div
    style="display: flex; flex-direction: column; gap: 16px; max-width: 420px"
  >
    <YpInputAdornment prepend="http://">
      <YpInput v-model="a" placeholder="请输入域名" block />
    </YpInputAdornment>
    <YpInputAdornment append=".com">
      <YpInput v-model="b" placeholder="请输入内容" block />
    </YpInputAdornment>
    <YpInputAdornment prepend="http://" append=".com">
      <YpInput v-model="c" placeholder="请输入域名" block />
    </YpInputAdornment>
  </div>
</template>
