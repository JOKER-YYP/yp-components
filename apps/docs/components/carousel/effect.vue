<template>
  <div class="wrap">
    <YpCarousel
      effect="fade"
      :autoplay="true"
      :interval="2200"
      height="150px"
      arrow="always"
    >
      <div class="slide s1">Fade 1</div>
      <div class="slide s2">Fade 2</div>
      <div class="slide s3">Fade 3</div>
    </YpCarousel>
  </div>
</template>
<style scoped>
.wrap {
  max-width: 560px;
}
.slide {
  height: 150px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 24px;
  font-weight: 600;
}
.s1 {
  background: #366ef4;
}
.s2 {
  background: #00a870;
}
.s3 {
  background: #ed7b2f;
}
</style>
