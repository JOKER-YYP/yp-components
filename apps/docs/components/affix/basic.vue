<script setup lang="ts">
import { ref } from "vue";
const top = ref(80);
</script>

<template>
  <div class="demo-affix-basic">
    <YpAffix :offset-top="top">
      <YpButton type="primary" @click="top += 10"
        >距顶 {{ top }}px 固钉</YpButton
      >
    </YpAffix>
  </div>
</template>
<style scoped>
.demo-affix-basic {
  min-height: 120px;
}
</style>
