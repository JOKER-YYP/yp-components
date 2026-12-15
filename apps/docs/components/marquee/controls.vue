<script setup lang="ts">
import { ref } from 'vue'
const playing = ref(true)
const marqueeRef = ref<{ play: () => void; pause: () => void } | null>(null)
function toggle() { if (playing.value) { marqueeRef.value?.pause() 
playing.value = false }
else {

marqueeRef.value?.play() 
playing.value = true }
}
</script>

<template>
  <div class="demo">
    <div class="actions">
      <YpButton size="small" @click="toggle">
        {{ playing ? "暂停" : "播放" }}
      </YpButton>
      <YpButton size="small" @click="marqueeRef?.pause">pause</YpButton>
      <YpButton size="small" type="primary" @click="marqueeRef?.play">
        play
      </YpButton>
    </div>
    <YpMarquee
      ref="marqueeRef"
      v-model:play="playing"
      :speed="70"
      :pause-on-hover="false"
    >
      <span class="item"
        >可通过 v-model:play 或 expose 的 play / pause 控制</span
      >
    </YpMarquee>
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
}
.item {
  padding-right: 48px;
}
</style>
