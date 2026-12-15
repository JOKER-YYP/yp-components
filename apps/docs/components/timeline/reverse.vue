<script setup lang="ts">
import { ref } from "vue";
const reverse = ref(true);
const items = [
  { content: "创建订单", timestamp: "2018-04-15" },
  { content: "审核通过", timestamp: "2018-04-13" },
  { content: "完成", timestamp: "2018-04-11", type: "success" as const },
];
</script>

<template>
  <div class="tl-demo">
    <YpSwitch v-model="reverse" /> <span class="hint">reverse</span>
    <YpTimeline :reverse="reverse" :items="items" />
  </div>
</template>
<style scoped>
.tl-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}
.hint {
  font-size: 12px;
  color: var(--yp-color-text-secondary, #5c6778);
}
</style>
