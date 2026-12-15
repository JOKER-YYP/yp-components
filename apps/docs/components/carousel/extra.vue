<template>
  <YpCarousel
    autoplay
    :interval="2500"
    height="140px"
    arrow="hover"
    grab-cursor
  >
    <div class="slide a">Auto A</div>
    <div class="slide b">Auto B</div>
    <div class="slide c">Auto C</div>
  </YpCarousel>
</template>
<style scoped>
.slide {
  height: 140px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  font-weight: 600;
}
.a {
  background: #e8f3ff;
  color: #0052d9;
}
.b {
  background: #e3f9e9;
  color: #2ba471;
}
.c {
  background: #fff1e9;
  color: #e37318;
}
</style>
