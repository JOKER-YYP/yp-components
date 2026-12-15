<script setup lang="ts">
import { reactive } from "vue";
const cfg = reactive({ rotate: 45, depth: 140, stretch: 0, scale: 0.85 });
const slides = [
  { n: 1, c: "#0052d9" },
  { n: 2, c: "#2ba471" },
  { n: 3, c: "#e37318" },
  { n: 4, c: "#0052d9" },
  { n: 5, c: "#2ba471" },
  { n: 6, c: "#e37318" },
];
</script>

<template>
  <div class="coverflow-demo">
    <div class="controls">
      <label>
        <span>rotate</span>
        <input
          v-model.number="cfg.rotate"
          type="range"
          min="0"
          max="80"
          step="1"
        />
        <em>{{ cfg.rotate }}°</em>
      </label>
      <label>
        <span>depth</span>
        <input
          v-model.number="cfg.depth"
          type="range"
          min="40"
          max="280"
          step="4"
        />
        <em>{{ cfg.depth }}</em>
      </label>
      <label>
        <span>stretch</span>
        <input
          v-model.number="cfg.stretch"
          type="range"
          min="-40"
          max="40"
          step="1"
        />
        <em>{{ cfg.stretch }}</em>
      </label>
      <label>
        <span>scale</span>
        <input
          v-model.number="cfg.scale"
          type="range"
          min="0.5"
          max="1"
          step="0.01"
        />
        <em>{{ cfg.scale.toFixed(2) }}</em>
      </label>
    </div>
    <YpCarousel
      effect="coverflow"
      :coverflow="cfg"
      :height="220"
      :autoplay="false"
      arrow="always"
      :pagination="{ type: 'dots-bar' }"
      trigger="click"
    >
      <YpCarouselItem v-for="s in slides" :key="s.n" :name="'cf' + s.n">
        <div class="slide" :style="{ background: s.c }">{{ s.n }}</div>
      </YpCarouselItem>
    </YpCarousel>
  </div>
</template>
<style scoped>
.coverflow-demo {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.controls {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px 16px;
}
.controls label {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
  color: var(--yp-color-text-secondary, #5c6778);
}
.controls span {
  min-width: 52px;
}
.controls em {
  font-style: normal;
  min-width: 40px;
  font-variant-numeric: tabular-nums;
  color: var(--yp-color-text, #1f2937);
}
.controls input[type="range"] {
  flex: 1;
  accent-color: var(--yp-color-primary, #0052d9);
}
.slide {
  height: 220px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 28px;
  font-weight: 600;
  border-radius: 8px;
  user-select: none;
}
</style>
