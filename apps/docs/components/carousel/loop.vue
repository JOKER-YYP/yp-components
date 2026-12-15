<script setup lang="ts">
const slides = [
  { t: "1", c: "s1" },
  { t: "2", c: "s2" },
  { t: "3", c: "s3" },
];
</script>

<template>
  <div class="demo-stack">
    <div>
      <p class="demo-label">
        默认 · loop（无缝 seamless）：末张再下一张 → 接回第 1 张
      </p>
      <YpCarousel
        height="140px"
        arrow="always"
        :autoplay="false"
        :pagination="{ type: 'dots-bar' }"
        trigger="click"
      >
        <div
          v-for="s in slides"
          :key="'loop-' + s.t"
          class="slide"
          :class="s.c"
        >
          无缝 · {{ s.t }}
        </div>
      </YpCarousel>
    </div>
    <div>
      <p class="demo-label">loop-mode="rewind"：末张再下一张 → 回弹到第 1 张</p>
      <YpCarousel
        height="140px"
        loop-mode="rewind"
        arrow="always"
        :autoplay="false"
        :pagination="{ type: 'fraction' }"
        indicator-position="outside"
        trigger="click"
      >
        <div
          v-for="s in slides"
          :key="'rewind-' + s.t"
          class="slide"
          :class="s.c"
        >
          回弹 · {{ s.t }}
        </div>
      </YpCarousel>
    </div>
    <div>
      <p class="demo-label">:loop="false"：不循环，到边界箭头禁用</p>
      <YpCarousel
        height="140px"
        :loop="false"
        arrow="always"
        :autoplay="false"
        indicator-position="outside"
        trigger="click"
      >
        <div
          v-for="s in slides"
          :key="'noloop-' + s.t"
          class="slide"
          :class="s.c"
        >
          不循环 · {{ s.t }}
        </div>
      </YpCarousel>
    </div>
  </div>
</template>
<style scoped src="./shared.css"></style>
<style scoped>
.slide {
  min-height: 140px;
  font-size: 18px;
}
</style>
