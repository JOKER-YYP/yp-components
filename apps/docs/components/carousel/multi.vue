<template>
  <div class="demo-stack">
    <div>
      <p class="demo-label">
        slides-per-view="2" + space-between="12" + slides-per-group="1"
      </p>
      <YpCarousel
        height="140px"
        :slides-per-view="2"
        :space-between="12"
        :slides-per-group="1"
        arrow="always"
        :autoplay="false"
        grab-cursor
      >
        <div v-for="n in 6" :key="n" class="slide" :class="'s' + n">
          {{ n }}
        </div>
      </YpCarousel>
    </div>
    <div>
      <p class="demo-label">
        slides-per-view="3" + centered-slides + space-between="8"
      </p>
      <YpCarousel
        height="140px"
        :slides-per-view="3"
        :space-between="8"
        centered-slides
        arrow="always"
        :autoplay="false"
        :pagination="{ type: 'dots-bar' }"
      >
        <div v-for="n in 6" :key="'c' + n" class="slide" :class="'s' + n">
          {{ n }}
        </div>
      </YpCarousel>
    </div>
  </div>
</template>
<style scoped src="./shared.css"></style>
<style scoped>
.slide {
  min-height: 140px;
  font-size: 20px;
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
.s5 {
  background: #8b5cf6;
}
.s6 {
  background: #07828b;
}
</style>
