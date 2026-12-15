<template>
  <div class="demo-stack">
    <div>
      <p class="demo-label">
        autoplay 对象：delay / pauseOnMouseEnter / reverseDirection
      </p>
      <YpCarousel
        height="130px"
        :autoplay="{
          delay: 1800,
          pauseOnMouseEnter: true,
          reverseDirection: true,
        }"
        arrow="hover"
        :pagination="{ type: 'progressbar' }"
      >
        <div class="slide s1">反向自动播放 1</div>
        <div class="slide s2">反向自动播放 2</div>
        <div class="slide s3">反向自动播放 3</div>
        <div class="slide s4">反向自动播放 4</div>
      </YpCarousel>
      <p class="hint">悬停暂停；松开后继续反向切换。</p>
    </div>
    <div>
      <p class="demo-label">loop=false + stopOnLastSlide（播到末页停止）</p>
      <YpCarousel
        height="130px"
        :loop="false"
        :autoplay="{
          delay: 1600,
          stopOnLastSlide: true,
          pauseOnMouseEnter: true,
        }"
        arrow="always"
      >
        <div class="slide s3">Start</div>
        <div class="slide s5">Middle</div>
        <div class="slide s6">End · 停在这里</div>
      </YpCarousel>
    </div>
  </div>
</template>
<style scoped src="./shared.css"></style>
<style scoped>
.slide {
  min-height: 130px;
  font-size: 18px;
}
</style>
