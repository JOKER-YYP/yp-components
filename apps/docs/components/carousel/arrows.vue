<script setup lang="ts">
const slides = [
  { t: "Always", c: "s1" },
  { t: "Hover", c: "s2" },
  { t: "Never", c: "s3" },
];
</script>

<template>
  <div class="demo-stack">
    <div>
      <p class="demo-label">arrow="always" 始终显示</p>
      <YpCarousel height="120px" arrow="always" :autoplay="false">
        <div
          v-for="(s, i) in slides"
          :key="'a-' + i"
          class="slide"
          :class="s.c"
        >
          {{ s.t }}
        </div>
      </YpCarousel>
    </div>
    <div>
      <p class="demo-label">arrow="hover" 悬停显示（默认）</p>
      <YpCarousel height="120px" arrow="hover" :autoplay="false">
        <div
          v-for="(s, i) in slides"
          :key="'h-' + i"
          class="slide"
          :class="s.c"
        >
          {{ s.t }}
        </div>
      </YpCarousel>
    </div>
    <div>
      <p class="demo-label">arrow="never" 隐藏箭头</p>
      <YpCarousel height="120px" arrow="never" :autoplay="false">
        <div
          v-for="(s, i) in slides"
          :key="'n-' + i"
          class="slide"
          :class="s.c"
        >
          {{ s.t }}
        </div>
      </YpCarousel>
    </div>
  </div>
</template>
<style scoped src="./shared.css"></style>
<style scoped>
.slide {
  min-height: 120px;
}
</style>
