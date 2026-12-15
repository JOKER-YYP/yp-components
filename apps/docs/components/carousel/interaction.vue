<template>
  <div class="demo-stack">
    <div>
      <p class="demo-label">
        grab-cursor + draggable 拖拽；dot-placement="top"
      </p>
      <YpCarousel
        height="140px"
        grab-cursor
        draggable
        arrow="always"
        dot-placement="top"
        :autoplay="false"
        :speed="400"
      >
        <div class="slide s1">拖拽切换 1</div>
        <div class="slide s2">拖拽切换 2</div>
        <div class="slide s3">拖拽切换 3</div>
      </YpCarousel>
    </div>
    <div>
      <p class="demo-label">mousewheel + keyboard（点击区域后滚轮 / 方向键）</p>
      <YpCarousel
        height="140px"
        mousewheel
        keyboard
        arrow="hover"
        :autoplay="false"
        :pagination="{ type: 'fraction' }"
      >
        <div class="slide s4">滚轮 / 键盘 1</div>
        <div class="slide s5">滚轮 / 键盘 2</div>
        <div class="slide s6">滚轮 / 键盘 3</div>
        <div class="slide s1">滚轮 / 键盘 4</div>
      </YpCarousel>
      <p class="hint">先点击走马灯获得焦点，再用方向键或滚轮切换。</p>
    </div>
  </div>
</template>
<style scoped src="./shared.css"></style>
<style scoped>
.slide {
  min-height: 140px;
}
</style>
