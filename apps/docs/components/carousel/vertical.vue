<template>
  <YpCarousel
    direction="vertical"
    :height="200"
    :autoplay="false"
    arrow="always"
    :pagination="{ type: 'dots-bar' }"
    dot-placement="right"
  >
    <div class="slide s1">纵向 1</div>
    <div class="slide s2">纵向 2</div>
    <div class="slide s3">纵向 3</div>
  </YpCarousel>
</template>
<style scoped>
.slide {
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 22px;
  font-weight: 600;
}
.s1 {
  background: #5b8cff;
}
.s2 {
  background: #48c79c;
}
.s3 {
  background: #f5a623;
}
</style>
