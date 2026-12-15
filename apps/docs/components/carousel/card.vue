<script setup lang="ts">
import { ref } from "vue";
const cardScale = ref(0.83);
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
  <div class="card-demo">
    <label class="scale-row">
      <span>卡片缩放比例 cardScale</span>
      <input
        v-model.number="cardScale"
        class="scale-input"
        type="range"
        min="0.5"
        max="0.9"
        step="0.01"
      />
      <em>{{ cardScale.toFixed(2) }}</em>
    </label>
    <YpCarousel
      type="card"
      :height="200"
      :autoplay="false"
      :card-scale="cardScale"
      arrow="always"
      :pagination="{ type: 'dots-bar' }"
      trigger="click"
    >
      <YpCarouselItem v-for="s in slides" :key="s.n" :name="'c' + s.n">
        <div class="slide" :style="{ background: s.c }">{{ s.n }}</div>
      </YpCarouselItem>
    </YpCarousel>
  </div>
</template>
<style scoped>
.card-demo {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.scale-row {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 13px;
  color: var(--yp-color-text-secondary, #5c6778);
}
.scale-row em {
  font-style: normal;
  min-width: 36px;
  font-variant-numeric: tabular-nums;
  color: var(--yp-color-text, #1f2937);
}
.scale-input {
  flex: 1;
  max-width: 280px;
  accent-color: var(--yp-color-primary, #0052d9);
}
.slide {
  height: 200px;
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
