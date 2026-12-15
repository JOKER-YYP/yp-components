<script setup lang="ts">
import { reactive } from "vue";
const cfg = reactive({
  rotate: -22,
  gapX: 100,
  gapY: 100,
  alpha: 0.15,
  cross: false,
});
</script>

<template>
  <div class="wm-custom">
    <div class="controls">
      <label>
        <span>rotate</span>
        <input
          v-model.number="cfg.rotate"
          type="range"
          min="-90"
          max="90"
          step="1"
        />
        <em>{{ cfg.rotate }}°</em>
      </label>
      <label>
        <span>gapX</span>
        <input
          v-model.number="cfg.gapX"
          type="range"
          min="40"
          max="200"
          step="4"
        />
        <em>{{ cfg.gapX }}</em>
      </label>
      <label>
        <span>gapY</span>
        <input
          v-model.number="cfg.gapY"
          type="range"
          min="40"
          max="200"
          step="4"
        />
        <em>{{ cfg.gapY }}</em>
      </label>
      <label>
        <span>alpha</span>
        <input
          v-model.number="cfg.alpha"
          type="range"
          min="0.05"
          max="0.5"
          step="0.01"
        />
        <em>{{ cfg.alpha.toFixed(2) }}</em>
      </label>
      <label class="check">
        <input v-model="cfg.cross" type="checkbox" />
        <span>cross 交错铺满</span>
      </label>
    </div>
    <YpWatermark
      content="YP Watermark"
      :rotate="cfg.rotate"
      :gap="[cfg.gapX, cfg.gapY]"
      :alpha="cfg.alpha"
      :cross="cfg.cross"
      :font="{ fontSize: 16, color: '#000' }"
    >
      <div class="box" />
    </YpWatermark>
  </div>
</template>
<style scoped>
.wm-custom {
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
  min-width: 48px;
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
.check {
  grid-column: 1 / -1;
}
.box {
  height: 200px;
  border-radius: 8px;
  background: linear-gradient(180deg, #f8fafc, #eef2f7);
}
</style>
