<template>
  <div class="demo-stack">
    <div>
      <p class="demo-label">trigger="hover" 悬停指示器切换（默认）</p>
      <YpCarousel
        height="120px"
        trigger="hover"
        arrow="never"
        :autoplay="false"
      >
        <div class="slide s1">Hover 1</div>
        <div class="slide s2">Hover 2</div>
        <div class="slide s3">Hover 3</div>
        <div class="slide s4">Hover 4</div>
      </YpCarousel>
    </div>
    <div>
      <p class="demo-label">trigger="click" 点击指示器切换</p>
      <YpCarousel
        height="120px"
        trigger="click"
        arrow="never"
        :autoplay="false"
      >
        <div class="slide s1">Click 1</div>
        <div class="slide s2">Click 2</div>
        <div class="slide s3">Click 3</div>
        <div class="slide s4">Click 4</div>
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
