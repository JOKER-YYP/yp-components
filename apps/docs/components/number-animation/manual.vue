<script setup lang="ts">
import { ref } from "vue";
const active = ref(false);
const animRef = ref<{ play: () => void } | null>(null);
const finished = ref(false);
function handlePlay() {
  finished.value = false;
  animRef.value?.play();
}
function handleActive() {
  finished.value = false;
  active.value = false;
  requestAnimationFrame(() => {
    active.value = true;
  });
}
</script>

<template>
  <div class="demo">
    <div class="actions">
      <YpButton size="small" type="primary" @click="handlePlay">
        play
      </YpButton>
      <YpButton size="small" @click="handleActive">切换 active</YpButton>
      <span v-if="finished" class="tip">完成</span>
    </div>
    <YpNumberAnimation
      ref="animRef"
      class="num"
      :from="0"
      :to="2026"
      :active="active"
      show-separator
      :duration="1500"
      @finish="finished = true"
    />
  </div>
</template>
<style scoped>
.demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}
.tip {
  font-size: 12px;
  color: var(--yp-color-success, #0f9f6e);
}
.num {
  font-size: 32px;
  font-weight: 600;
}
</style>
