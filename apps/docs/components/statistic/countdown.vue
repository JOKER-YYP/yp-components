<script setup lang="ts">
import { ref } from "vue";
const deadline = ref(Date.now() + 1000 * 60 * 60 * 7);
const vip = ref(Date.now() + 1000 * 60 * 60 * 24 * 2);
function reset() {
  vip.value = Date.now() + 1000 * 60 * 60 * 24 * 2;
}
</script>

<template>
  <div class="stat-col">
    <div class="stat-row">
      <YpStatisticCountdown title="距离开抢" :value="deadline" />
      <YpStatisticCountdown
        title="VIP 剩余"
        format="DD [天] HH:mm:ss"
        :value="vip"
      />
    </div>
    <YpButton size="sm" @click="reset">重置 VIP</YpButton>
  </div>
</template>
<style scoped>
.stat-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}
.stat-row {
  display: flex;
  flex-wrap: wrap;
  gap: 48px;
}
</style>
