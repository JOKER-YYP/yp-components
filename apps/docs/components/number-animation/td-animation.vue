<script setup lang="ts">
import { ref } from "vue";
const start = ref(false);
const value = ref(56.32);
const refUp = ref<{ start: () => void } | null>(null);
</script>

<template>
  <div class="demo">
    <div class="actions">
      <YpButton size="small" type="primary" @click="start = true">
        Start
      </YpButton>
      <YpButton size="small" @click="value = 98.12">Update value</YpButton>
      <YpButton size="small" @click="refUp?.start">refs.start</YpButton>
    </div>
    <div class="label">Statistic animation</div>
    <YpNumberAnimation
      ref="refUp"
      class="num"
      :value="value"
      :animation="{ valueFrom: 0, duration: 2000 }"
      :animation-start="start"
      :decimal-places="2"
      suffix="%"
    />
  </div>
</template>
<style scoped>
.demo {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.label {
  font-size: 12px;
  color: var(--yp-color-text-secondary, #666);
}
.num {
  font-size: 28px;
  font-weight: 600;
  color: var(--yp-color-primary, #1677ff);
}
</style>
