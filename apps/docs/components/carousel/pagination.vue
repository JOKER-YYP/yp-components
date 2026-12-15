<script setup lang="ts">
const slides = [
  { t: "1", c: "s1" },
  { t: "2", c: "s2" },
  { t: "3", c: "s3" },
  { t: "4", c: "s4" },
];
</script>

<template>
  <div class="demo-stack">
    <div>
      <p class="demo-label">
        bullets（默认圆点）+ indicator-position="outside"
      </p>
      <YpCarousel
        height="140px"
        arrow="always"
        indicator-position="outside"
        :autoplay="false"
        trigger="click"
      >
        <div v-for="s in slides" :key="'b-' + s.t" class="slide" :class="s.c">
          {{ s.t }}
        </div>
      </YpCarousel>
    </div>
    <div>
      <p class="demo-label">dots-bar（条状）· 内侧</p>
      <YpCarousel
        height="140px"
        arrow="always"
        :pagination="{ type: 'dots-bar' }"
        :autoplay="false"
        trigger="click"
      >
        <div v-for="s in slides" :key="'bar-' + s.t" class="slide" :class="s.c">
          {{ s.t }}
        </div>
      </YpCarousel>
    </div>
    <div>
      <p class="demo-label">fraction（分式）· 内侧</p>
      <YpCarousel
        height="140px"
        arrow="always"
        :pagination="{ type: 'fraction' }"
        :autoplay="false"
        trigger="click"
      >
        <div v-for="s in slides" :key="'f-' + s.t" class="slide" :class="s.c">
          {{ s.t }}
        </div>
      </YpCarousel>
    </div>
    <div>
      <p class="demo-label">progressbar（进度条）· 外侧</p>
      <YpCarousel
        height="140px"
        arrow="always"
        :pagination="{ type: 'progressbar', placement: 'outside' }"
        indicator-position="outside"
        :autoplay="false"
        trigger="click"
      >
        <div v-for="s in slides" :key="'p-' + s.t" class="slide" :class="s.c">
          {{ s.t }}
        </div>
      </YpCarousel>
    </div>
  </div>
</template>
<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.demo-label {
  margin: 0 0 8px;
  font-size: 13px;
  color: var(--yp-color-text-secondary, #5c6778);
}
.slide {
  height: 140px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 22px;
  font-weight: 600;
  border-radius: 6px;
}
.s1 {
  background: #0052d9;
}
.s2 {
  background: #2ba471;
}
.s3 {
  background: #e37318;
}
.s4 {
  background: #d54941;
}
</style>
