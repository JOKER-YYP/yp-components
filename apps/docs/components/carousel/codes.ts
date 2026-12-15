import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { Carousel } from 'yp-plus'
</script>

<template>
  <YpCarousel height="160px" arrow="always">
    <div class="slide s1">1</div>
    <div class="slide s2">2</div>
    <div class="slide s3">3</div>
    <div class="slide s4">4</div>
  </YpCarousel>
</template>

<style scoped>
.slide {
  height: 160px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 28px;
  font-weight: 600;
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
</style>`,
  vue2: `<script>
import { Carousel } from 'yp-ui'
</script>

<template>
  <yp-carousel height="160px" arrow="always">
    <div class="slide s1">1</div>
    <div class="slide s2">2</div>
    <div class="slide s3">3</div>
    <div class="slide s4">4</div>
  </yp-carousel>
</template>

<style scoped>
.slide {
  height: 160px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 28px;
  font-weight: 600;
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
</style>`,
  react: `import { Carousel } from 'yp-react'

export function Demo() {
  return (
    <>
      <Carousel height="160px" arrow="always">
          <div className="slide s1">1</div>
          <div className="slide s2">2</div>
          <div className="slide s3">3</div>
          <div className="slide s4">4</div>
        </Carousel>
    </>
  )
}`,
};
export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { Carousel } from 'yp-plus'
</script>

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
</style>`,
  vue2: `<script>
import { Carousel } from 'yp-ui'
</script>

<template>
  <yp-carousel
    autoplay
    :interval="2500"
    height="140px"
    arrow="hover"
    grab-cursor
  >
    <div class="slide a">Auto A</div>
    <div class="slide b">Auto B</div>
    <div class="slide c">Auto C</div>
  </yp-carousel>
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
</style>`,
  react: `import { Carousel } from 'yp-react'

export function Demo() {
  return (
    <>
      <Carousel
          autoplay
          interval={2500}
          height="140px"
          arrow="hover"
          grab-cursor
        >
          <div className="slide a">Auto A</div>
          <div className="slide b">Auto B</div>
          <div className="slide c">Auto C</div>
        </Carousel>
    </>
  )
}`,
};
export const autoplayConfigCodes: DemoCodes = {
  vue3: `<script setup>
import { Carousel } from 'yp-plus'
</script>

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
</style>`,
  vue2: `<script>
import { Carousel } from 'yp-ui'
</script>

<template>
  <div class="demo-stack">
    <div>
      <p class="demo-label">
        autoplay 对象：delay / pauseOnMouseEnter / reverseDirection
      </p>
      <yp-carousel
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
      </yp-carousel>
      <p class="hint">悬停暂停；松开后继续反向切换。</p>
    </div>
    <div>
      <p class="demo-label">loop=false + stopOnLastSlide（播到末页停止）</p>
      <yp-carousel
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
      </yp-carousel>
    </div>
  </div>
</template>

<style scoped src="./shared.css"></style>

<style scoped>
.slide {
  min-height: 130px;
  font-size: 18px;
}
</style>`,
  react: `import { Carousel } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-stack">
          <div>
            <p className="demo-label">
              autoplay 对象：delay / pauseOnMouseEnter / reverseDirection
            </p>
            <Carousel
              height="130px"
              autoplay={{
                delay: 1800,
                pauseOnMouseEnter: true,
                reverseDirection: true,
              }}
              arrow="hover"
              pagination={{ type: 'progressbar' }}
            >
              <div className="slide s1">反向自动播放 1</div>
              <div className="slide s2">反向自动播放 2</div>
              <div className="slide s3">反向自动播放 3</div>
              <div className="slide s4">反向自动播放 4</div>
            </Carousel>
            <p className="hint">悬停暂停；松开后继续反向切换。</p>
          </div>
          <div>
            <p className="demo-label">loop=false + stopOnLastSlide（播到末页停止）</p>
            <Carousel
              height="130px"
              loop={false}
              autoplay={{
                delay: 1600,
                stopOnLastSlide: true,
                pauseOnMouseEnter: true,
              }}
              arrow="always"
            >
              <div className="slide s3">Start</div>
              <div className="slide s5">Middle</div>
              <div className="slide s6">End · 停在这里</div>
            </Carousel>
          </div>
        </div>
    </>
  )
}`,
};
export const paginationCodes: DemoCodes = {
  vue3: `<script setup>
import { Carousel } from 'yp-plus'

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
</style>`,
  vue2: `<script>
import { Carousel } from 'yp-ui'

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
      <yp-carousel
        height="140px"
        arrow="always"
        indicator-position="outside"
        :autoplay="false"
        trigger="click"
      >
        <div v-for="s in slides" :key="'b-' + s.t" class="slide" :class="s.c">
          {{ s.t }}
        </div>
      </yp-carousel>
    </div>
    <div>
      <p class="demo-label">dots-bar（条状）· 内侧</p>
      <yp-carousel
        height="140px"
        arrow="always"
        :pagination="{ type: 'dots-bar' }"
        :autoplay="false"
        trigger="click"
      >
        <div v-for="s in slides" :key="'bar-' + s.t" class="slide" :class="s.c">
          {{ s.t }}
        </div>
      </yp-carousel>
    </div>
    <div>
      <p class="demo-label">fraction（分式）· 内侧</p>
      <yp-carousel
        height="140px"
        arrow="always"
        :pagination="{ type: 'fraction' }"
        :autoplay="false"
        trigger="click"
      >
        <div v-for="s in slides" :key="'f-' + s.t" class="slide" :class="s.c">
          {{ s.t }}
        </div>
      </yp-carousel>
    </div>
    <div>
      <p class="demo-label">progressbar（进度条）· 外侧</p>
      <yp-carousel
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
      </yp-carousel>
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
</style>`,
  react: `import { Carousel } from 'yp-react'

export function Demo() {
  const slides = [
    { t: "1", c: "s1" },
    { t: "2", c: "s2" },
    { t: "3", c: "s3" },
    { t: "4", c: "s4" },
  ];
  return (
    <>
      <div className="demo-stack">
          <div>
            <p className="demo-label">
              bullets（默认圆点）+ indicator-position="outside"
            </p>
            <Carousel
              height="140px"
              arrow="always"
              indicatorPosition="outside"
              autoplay={false}
              trigger="click"
            >
              <div :key="'b-' + s.t" className="slide" :class="s.c">
                {{ s.t }}
              </div>
            </Carousel>
          </div>
          <div>
            <p className="demo-label">dots-bar（条状）· 内侧</p>
            <Carousel
              height="140px"
              arrow="always"
              pagination={{ type: 'dots-bar' }}
              autoplay={false}
              trigger="click"
            >
              <div :key="'bar-' + s.t" className="slide" :class="s.c">
                {{ s.t }}
              </div>
            </Carousel>
          </div>
          <div>
            <p className="demo-label">fraction（分式）· 内侧</p>
            <Carousel
              height="140px"
              arrow="always"
              pagination={{ type: 'fraction' }}
              autoplay={false}
              trigger="click"
            >
              <div :key="'f-' + s.t" className="slide" :class="s.c">
                {{ s.t }}
              </div>
            </Carousel>
          </div>
          <div>
            <p className="demo-label">progressbar（进度条）· 外侧</p>
            <Carousel
              height="140px"
              arrow="always"
              pagination={{ type: 'progressbar', placement: 'outside' }}
              indicatorPosition="outside"
              autoplay={false}
              trigger="click"
            >
              <div :key="'p-' + s.t" className="slide" :class="s.c">
                {{ s.t }}
              </div>
            </Carousel>
          </div>
        </div>
    </>
  )
}`,
};
export const loopCodes: DemoCodes = {
  vue3: `<script setup>
import { Carousel } from 'yp-plus'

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
</style>`,
  vue2: `<script>
import { Carousel } from 'yp-ui'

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
      <yp-carousel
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
      </yp-carousel>
    </div>
    <div>
      <p class="demo-label">loop-mode="rewind"：末张再下一张 → 回弹到第 1 张</p>
      <yp-carousel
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
      </yp-carousel>
    </div>
    <div>
      <p class="demo-label">:loop="false"：不循环，到边界箭头禁用</p>
      <yp-carousel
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
      </yp-carousel>
    </div>
  </div>
</template>

<style scoped src="./shared.css"></style>

<style scoped>
.slide {
  min-height: 140px;
  font-size: 18px;
}
</style>`,
  react: `import { Carousel } from 'yp-react'

export function Demo() {
  const slides = [
    { t: "1", c: "s1" },
    { t: "2", c: "s2" },
    { t: "3", c: "s3" },
  ];
  return (
    <>
      <div className="demo-stack">
          <div>
            <p className="demo-label">
              默认 · loop（无缝 seamless）：末张再下一张 → 接回第 1 张
            </p>
            <Carousel
              height="140px"
              arrow="always"
              autoplay={false}
              pagination={{ type: 'dots-bar' }}
              trigger="click"
            >
              <div
               
                :key="'loop-' + s.t"
                className="slide"
                :class="s.c"
              >
                无缝 · {{ s.t }}
              </div>
            </Carousel>
          </div>
          <div>
            <p className="demo-label">loop-mode="rewind"：末张再下一张 → 回弹到第 1 张</p>
            <Carousel
              height="140px"
              loopMode="rewind"
              arrow="always"
              autoplay={false}
              pagination={{ type: 'fraction' }}
              indicatorPosition="outside"
              trigger="click"
            >
              <div
               
                :key="'rewind-' + s.t"
                className="slide"
                :class="s.c"
              >
                回弹 · {{ s.t }}
              </div>
            </Carousel>
          </div>
          <div>
            <p className="demo-label">:loop="false"：不循环，到边界箭头禁用</p>
            <Carousel
              height="140px"
              loop={false}
              arrow="always"
              autoplay={false}
              indicatorPosition="outside"
              trigger="click"
            >
              <div
               
                :key="'noloop-' + s.t"
                className="slide"
                :class="s.c"
              >
                不循环 · {{ s.t }}
              </div>
            </Carousel>
          </div>
        </div>
    </>
  )
}`,
};
export const arrowsCodes: DemoCodes = {
  vue3: `<script setup>
import { Carousel } from 'yp-plus'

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
</style>`,
  vue2: `<script>
import { Carousel } from 'yp-ui'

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
      <yp-carousel height="120px" arrow="always" :autoplay="false">
        <div
          v-for="(s, i) in slides"
          :key="'a-' + i"
          class="slide"
          :class="s.c"
        >
          {{ s.t }}
        </div>
      </yp-carousel>
    </div>
    <div>
      <p class="demo-label">arrow="hover" 悬停显示（默认）</p>
      <yp-carousel height="120px" arrow="hover" :autoplay="false">
        <div
          v-for="(s, i) in slides"
          :key="'h-' + i"
          class="slide"
          :class="s.c"
        >
          {{ s.t }}
        </div>
      </yp-carousel>
    </div>
    <div>
      <p class="demo-label">arrow="never" 隐藏箭头</p>
      <yp-carousel height="120px" arrow="never" :autoplay="false">
        <div
          v-for="(s, i) in slides"
          :key="'n-' + i"
          class="slide"
          :class="s.c"
        >
          {{ s.t }}
        </div>
      </yp-carousel>
    </div>
  </div>
</template>

<style scoped src="./shared.css"></style>

<style scoped>
.slide {
  min-height: 120px;
}
</style>`,
  react: `import { Carousel } from 'yp-react'

export function Demo() {
  const slides = [
    { t: "Always", c: "s1" },
    { t: "Hover", c: "s2" },
    { t: "Never", c: "s3" },
  ];
  return (
    <>
      <div className="demo-stack">
          <div>
            <p className="demo-label">arrow="always" 始终显示</p>
            <Carousel height="120px" arrow="always" autoplay={false}>
              <div
               
                :key="'a-' + i"
                className="slide"
                :class="s.c"
              >
                {{ s.t }}
              </div>
            </Carousel>
          </div>
          <div>
            <p className="demo-label">arrow="hover" 悬停显示（默认）</p>
            <Carousel height="120px" arrow="hover" autoplay={false}>
              <div
               
                :key="'h-' + i"
                className="slide"
                :class="s.c"
              >
                {{ s.t }}
              </div>
            </Carousel>
          </div>
          <div>
            <p className="demo-label">arrow="never" 隐藏箭头</p>
            <Carousel height="120px" arrow="never" autoplay={false}>
              <div
               
                :key="'n-' + i"
                className="slide"
                :class="s.c"
              >
                {{ s.t }}
              </div>
            </Carousel>
          </div>
        </div>
    </>
  )
}`,
};
export const triggerCodes: DemoCodes = {
  vue3: `<script setup>
import { Carousel } from 'yp-plus'
</script>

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
</style>`,
  vue2: `<script>
import { Carousel } from 'yp-ui'
</script>

<template>
  <div class="demo-stack">
    <div>
      <p class="demo-label">trigger="hover" 悬停指示器切换（默认）</p>
      <yp-carousel
        height="120px"
        trigger="hover"
        arrow="never"
        :autoplay="false"
      >
        <div class="slide s1">Hover 1</div>
        <div class="slide s2">Hover 2</div>
        <div class="slide s3">Hover 3</div>
        <div class="slide s4">Hover 4</div>
      </yp-carousel>
    </div>
    <div>
      <p class="demo-label">trigger="click" 点击指示器切换</p>
      <yp-carousel
        height="120px"
        trigger="click"
        arrow="never"
        :autoplay="false"
      >
        <div class="slide s1">Click 1</div>
        <div class="slide s2">Click 2</div>
        <div class="slide s3">Click 3</div>
        <div class="slide s4">Click 4</div>
      </yp-carousel>
    </div>
  </div>
</template>

<style scoped src="./shared.css"></style>

<style scoped>
.slide {
  min-height: 120px;
}
</style>`,
  react: `import { Carousel } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-stack">
          <div>
            <p className="demo-label">trigger="hover" 悬停指示器切换（默认）</p>
            <Carousel
              height="120px"
              trigger="hover"
              arrow="never"
              autoplay={false}
            >
              <div className="slide s1">Hover 1</div>
              <div className="slide s2">Hover 2</div>
              <div className="slide s3">Hover 3</div>
              <div className="slide s4">Hover 4</div>
            </Carousel>
          </div>
          <div>
            <p className="demo-label">trigger="click" 点击指示器切换</p>
            <Carousel
              height="120px"
              trigger="click"
              arrow="never"
              autoplay={false}
            >
              <div className="slide s1">Click 1</div>
              <div className="slide s2">Click 2</div>
              <div className="slide s3">Click 3</div>
              <div className="slide s4">Click 4</div>
            </Carousel>
          </div>
        </div>
    </>
  )
}`,
};
export const effectCodes: DemoCodes = {
  vue3: `<script setup>
import { Carousel } from 'yp-plus'
</script>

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
</style>`,
  vue2: `<script>
import { Carousel } from 'yp-ui'
</script>

<template>
  <div class="wrap">
    <yp-carousel
      effect="fade"
      :autoplay="true"
      :interval="2200"
      height="150px"
      arrow="always"
    >
      <div class="slide s1">Fade 1</div>
      <div class="slide s2">Fade 2</div>
      <div class="slide s3">Fade 3</div>
    </yp-carousel>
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
</style>`,
  react: `import { Carousel } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="wrap">
          <Carousel
            effect="fade"
            autoplay={true}
            interval={2200}
            height="150px"
            arrow="always"
          >
            <div className="slide s1">Fade 1</div>
            <div className="slide s2">Fade 2</div>
            <div className="slide s3">Fade 3</div>
          </Carousel>
        </div>
    </>
  )
}`,
};
export const verticalCodes: DemoCodes = {
  vue3: `<script setup>
import { Carousel } from 'yp-plus'
</script>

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
</style>`,
  vue2: `<script>
import { Carousel } from 'yp-ui'
</script>

<template>
  <yp-carousel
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
  </yp-carousel>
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
</style>`,
  react: `import { Carousel } from 'yp-react'

export function Demo() {
  return (
    <>
      <Carousel
          direction="vertical"
          height={200}
          autoplay={false}
          arrow="always"
          pagination={{ type: 'dots-bar' }}
          dotPlacement="right"
        >
          <div className="slide s1">纵向 1</div>
          <div className="slide s2">纵向 2</div>
          <div className="slide s3">纵向 3</div>
        </Carousel>
    </>
  )
}`,
};
export const multiCodes: DemoCodes = {
  vue3: `<script setup>
import { Carousel } from 'yp-plus'
</script>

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
</style>`,
  vue2: `<script>
import { Carousel } from 'yp-ui'
</script>

<template>
  <div class="demo-stack">
    <div>
      <p class="demo-label">
        slides-per-view="2" + space-between="12" + slides-per-group="1"
      </p>
      <yp-carousel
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
      </yp-carousel>
    </div>
    <div>
      <p class="demo-label">
        slides-per-view="3" + centered-slides + space-between="8"
      </p>
      <yp-carousel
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
      </yp-carousel>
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
</style>`,
  react: `import { Carousel } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-stack">
          <div>
            <p className="demo-label">
              slides-per-view="2" + space-between="12" + slides-per-group="1"
            </p>
            <Carousel
              height="140px"
              slidesPerView={2}
              spaceBetween={12}
              slidesPerGroup={1}
              arrow="always"
              autoplay={false}
              grab-cursor
            >
              <div :key="n" className="slide" :class="'s' + n">
                {{ n }}
              </div>
            </Carousel>
          </div>
          <div>
            <p className="demo-label">
              slides-per-view="3" + centered-slides + space-between="8"
            </p>
            <Carousel
              height="140px"
              slidesPerView={3}
              spaceBetween={8}
              centered-slides
              arrow="always"
              autoplay={false}
              pagination={{ type: 'dots-bar' }}
            >
              <div :key="'c' + n" className="slide" :class="'s' + n">
                {{ n }}
              </div>
            </Carousel>
          </div>
        </div>
    </>
  )
}`,
};
export const cardCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Carousel, CarouselItem } from 'yp-plus'

const cardScale = ref(0.83)
const slides = [ { n: 1, c: '#0052d9' }, { n: 2, c: '#2ba471' }, { n: 3, c: '#e37318' }, { n: 4, c: '#0052d9' }, { n: 5, c: '#2ba471' }, { n: 6, c: '#e37318' },
]
</script>

<template>
  <div class="card-demo">
    <label class="scale-row">
      <span>卡片缩放比例 cardScale</span>
      <input
        v-model.number="cardScale"
        class="scale-input"
        type="range"
        min="0.5"
        max="0.9"
        step="0.01"
      />
      <em>{{ cardScale.toFixed(2) }}</em>
    </label>
    <YpCarousel
      type="card"
      :height="200"
      :autoplay="false"
      :card-scale="cardScale"
      arrow="always"
      :pagination="{ type: 'dots-bar' }"
      trigger="click"
    >
      <YpCarouselItem v-for="s in slides" :key="s.n" :name="'c' + s.n">
        <div class="slide" :style="{ background: s.c }">{{ s.n }}</div>
      </YpCarouselItem>
    </YpCarousel>
  </div>
</template>

<style scoped>
.card-demo {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.scale-row {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 13px;
  color: var(--yp-color-text-secondary, #5c6778);
}
.scale-row em {
  font-style: normal;
  min-width: 36px;
  font-variant-numeric: tabular-nums;
  color: var(--yp-color-text, #1f2937);
}
.scale-input {
  flex: 1;
  max-width: 280px;
  accent-color: var(--yp-color-primary, #0052d9);
}
.slide {
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 28px;
  font-weight: 600;
  border-radius: 8px;
  user-select: none;
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Carousel, CarouselItem } from 'yp-ui'

const cardScale = ref(0.83)
const slides = [ { n: 1, c: '#0052d9' }, { n: 2, c: '#2ba471' }, { n: 3, c: '#e37318' }, { n: 4, c: '#0052d9' }, { n: 5, c: '#2ba471' }, { n: 6, c: '#e37318' },
]
</script>

<template>
  <div class="card-demo">
    <label class="scale-row">
      <span>卡片缩放比例 cardScale</span>
      <input
        v-model.number="cardScale"
        class="scale-input"
        type="range"
        min="0.5"
        max="0.9"
        step="0.01"
      />
      <em>{{ cardScale.toFixed(2) }}</em>
    </label>
    <yp-carousel
      type="card"
      :height="200"
      :autoplay="false"
      :card-scale="cardScale"
      arrow="always"
      :pagination="{ type: 'dots-bar' }"
      trigger="click"
    >
      <yp-carousel-item v-for="s in slides" :key="s.n" :name="'c' + s.n">
        <div class="slide" :style="{ background: s.c }">{{ s.n }}</div>
      </yp-carousel-item>
    </yp-carousel>
  </div>
</template>

<style scoped>
.card-demo {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.scale-row {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 13px;
  color: var(--yp-color-text-secondary, #5c6778);
}
.scale-row em {
  font-style: normal;
  min-width: 36px;
  font-variant-numeric: tabular-nums;
  color: var(--yp-color-text, #1f2937);
}
.scale-input {
  flex: 1;
  max-width: 280px;
  accent-color: var(--yp-color-primary, #0052d9);
}
.slide {
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 28px;
  font-weight: 600;
  border-radius: 8px;
  user-select: none;
}
</style>`,
  react: `import { useState } from 'react'
import { Carousel, CarouselItem } from 'yp-react'

export function Demo() {
  const [cardScale, setCardScale] = useState(0.83)
const slides = [ { n: 1, c: '#0052d9' }, { n: 2, c: '#2ba471' }, { n: 3, c: '#e37318' }, { n: 4, c: '#0052d9' }, { n: 5, c: '#2ba471' }, { n: 6, c: '#e37318' },
  ]
  return (
    <>
      <div className="card-demo">
          <label className="scale-row">
            <span>卡片缩放比例 cardScale</span>
            <input
              v-model.number="cardScale"
              className="scale-input"
              type="range"
              min="0.5"
              max="0.9"
              step="0.01"
            />
            <em>{{ cardScale.toFixed(2) }}</em>
          </label>
          <Carousel
            type="card"
            height={200}
            autoplay={false}
            cardScale={cardScale}
            arrow="always"
            pagination={{ type: 'dots-bar' }}
            trigger="click"
          >
            <CarouselItem vFor="s in slides" key={s.n} name={'c' + s.n}>
              <div className="slide" :style="{ background: s.c }">{{ s.n }}</div>
            </CarouselItem>
          </Carousel>
        </div>
    </>
  )
}`,
};
export const coverflowCodes: DemoCodes = {
  vue3: `<script setup>
import { reactive } from 'vue'
import { Carousel, CarouselItem } from 'yp-plus'

const cfg = reactive({ rotate: 45, depth: 140, stretch: 0, scale: 0.85,
})
const slides = [ { n: 1, c: '#0052d9' }, { n: 2, c: '#2ba471' }, { n: 3, c: '#e37318' }, { n: 4, c: '#0052d9' }, { n: 5, c: '#2ba471' }, { n: 6, c: '#e37318' },
]
</script>

<template>
  <div class="coverflow-demo">
    <div class="controls">
      <label>
        <span>rotate</span>
        <input
          v-model.number="cfg.rotate"
          type="range"
          min="0"
          max="80"
          step="1"
        />
        <em>{{ cfg.rotate }}°</em>
      </label>
      <label>
        <span>depth</span>
        <input
          v-model.number="cfg.depth"
          type="range"
          min="40"
          max="280"
          step="4"
        />
        <em>{{ cfg.depth }}</em>
      </label>
      <label>
        <span>stretch</span>
        <input
          v-model.number="cfg.stretch"
          type="range"
          min="-40"
          max="40"
          step="1"
        />
        <em>{{ cfg.stretch }}</em>
      </label>
      <label>
        <span>scale</span>
        <input
          v-model.number="cfg.scale"
          type="range"
          min="0.5"
          max="1"
          step="0.01"
        />
        <em>{{ cfg.scale.toFixed(2) }}</em>
      </label>
    </div>
    <YpCarousel
      effect="coverflow"
      :coverflow="cfg"
      :height="220"
      :autoplay="false"
      arrow="always"
      :pagination="{ type: 'dots-bar' }"
      trigger="click"
    >
      <YpCarouselItem v-for="s in slides" :key="s.n" :name="'cf' + s.n">
        <div class="slide" :style="{ background: s.c }">{{ s.n }}</div>
      </YpCarouselItem>
    </YpCarousel>
  </div>
</template>

<style scoped>
.coverflow-demo {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.controls {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px 16px;
}
.controls label {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
  color: var(--yp-color-text-secondary, #5c6778);
}
.controls span {
  min-width: 52px;
}
.controls em {
  font-style: normal;
  min-width: 40px;
  font-variant-numeric: tabular-nums;
  color: var(--yp-color-text, #1f2937);
}
.controls input[type="range"] {
  flex: 1;
  accent-color: var(--yp-color-primary, #0052d9);
}
.slide {
  height: 220px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 28px;
  font-weight: 600;
  border-radius: 8px;
  user-select: none;
}
</style>`,
  vue2: `<script>
import { reactive } from 'vue'
import { Carousel, CarouselItem } from 'yp-ui'

const cfg = reactive({ rotate: 45, depth: 140, stretch: 0, scale: 0.85,
})
const slides = [ { n: 1, c: '#0052d9' }, { n: 2, c: '#2ba471' }, { n: 3, c: '#e37318' }, { n: 4, c: '#0052d9' }, { n: 5, c: '#2ba471' }, { n: 6, c: '#e37318' },
]
</script>

<template>
  <div class="coverflow-demo">
    <div class="controls">
      <label>
        <span>rotate</span>
        <input
          v-model.number="cfg.rotate"
          type="range"
          min="0"
          max="80"
          step="1"
        />
        <em>{{ cfg.rotate }}°</em>
      </label>
      <label>
        <span>depth</span>
        <input
          v-model.number="cfg.depth"
          type="range"
          min="40"
          max="280"
          step="4"
        />
        <em>{{ cfg.depth }}</em>
      </label>
      <label>
        <span>stretch</span>
        <input
          v-model.number="cfg.stretch"
          type="range"
          min="-40"
          max="40"
          step="1"
        />
        <em>{{ cfg.stretch }}</em>
      </label>
      <label>
        <span>scale</span>
        <input
          v-model.number="cfg.scale"
          type="range"
          min="0.5"
          max="1"
          step="0.01"
        />
        <em>{{ cfg.scale.toFixed(2) }}</em>
      </label>
    </div>
    <yp-carousel
      effect="coverflow"
      :coverflow="cfg"
      :height="220"
      :autoplay="false"
      arrow="always"
      :pagination="{ type: 'dots-bar' }"
      trigger="click"
    >
      <yp-carousel-item v-for="s in slides" :key="s.n" :name="'cf' + s.n">
        <div class="slide" :style="{ background: s.c }">{{ s.n }}</div>
      </yp-carousel-item>
    </yp-carousel>
  </div>
</template>

<style scoped>
.coverflow-demo {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.controls {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px 16px;
}
.controls label {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
  color: var(--yp-color-text-secondary, #5c6778);
}
.controls span {
  min-width: 52px;
}
.controls em {
  font-style: normal;
  min-width: 40px;
  font-variant-numeric: tabular-nums;
  color: var(--yp-color-text, #1f2937);
}
.controls input[type="range"] {
  flex: 1;
  accent-color: var(--yp-color-primary, #0052d9);
}
.slide {
  height: 220px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 28px;
  font-weight: 600;
  border-radius: 8px;
  user-select: none;
}
</style>`,
  react: `import { Carousel, CarouselItem } from 'yp-react'

export function Demo() {
  const cfg = reactive({ rotate: 45, depth: 140, stretch: 0, scale: 0.85,
  })
const slides = [ { n: 1, c: '#0052d9' }, { n: 2, c: '#2ba471' }, { n: 3, c: '#e37318' }, { n: 4, c: '#0052d9' }, { n: 5, c: '#2ba471' }, { n: 6, c: '#e37318' },
  ]
  return (
    <>
      <div className="coverflow-demo">
          <div className="controls">
            <label>
              <span>rotate</span>
              <input
                v-model.number="cfg.rotate"
                type="range"
                min="0"
                max="80"
                step="1"
              />
              <em>{{ cfg.rotate }}°</em>
            </label>
            <label>
              <span>depth</span>
              <input
                v-model.number="cfg.depth"
                type="range"
                min="40"
                max="280"
                step="4"
              />
              <em>{{ cfg.depth }}</em>
            </label>
            <label>
              <span>stretch</span>
              <input
                v-model.number="cfg.stretch"
                type="range"
                min="-40"
                max="40"
                step="1"
              />
              <em>{{ cfg.stretch }}</em>
            </label>
            <label>
              <span>scale</span>
              <input
                v-model.number="cfg.scale"
                type="range"
                min="0.5"
                max="1"
                step="0.01"
              />
              <em>{{ cfg.scale.toFixed(2) }}</em>
            </label>
          </div>
          <Carousel
            effect="coverflow"
            coverflow={cfg}
            height={220}
            autoplay={false}
            arrow="always"
            pagination={{ type: 'dots-bar' }}
            trigger="click"
          >
            <CarouselItem vFor="s in slides" key={s.n} name={'cf' + s.n}>
              <div className="slide" :style="{ background: s.c }">{{ s.n }}</div>
            </CarouselItem>
          </Carousel>
        </div>
    </>
  )
}`,
};
export const interactionCodes: DemoCodes = {
  vue3: `<script setup>
import { Carousel } from 'yp-plus'
</script>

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
</style>`,
  vue2: `<script>
import { Carousel } from 'yp-ui'
</script>

<template>
  <div class="demo-stack">
    <div>
      <p class="demo-label">
        grab-cursor + draggable 拖拽；dot-placement="top"
      </p>
      <yp-carousel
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
      </yp-carousel>
    </div>
    <div>
      <p class="demo-label">mousewheel + keyboard（点击区域后滚轮 / 方向键）</p>
      <yp-carousel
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
      </yp-carousel>
      <p class="hint">先点击走马灯获得焦点，再用方向键或滚轮切换。</p>
    </div>
  </div>
</template>

<style scoped src="./shared.css"></style>

<style scoped>
.slide {
  min-height: 140px;
}
</style>`,
  react: `import { Carousel } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-stack">
          <div>
            <p className="demo-label">
              grab-cursor + draggable 拖拽；dot-placement="top"
            </p>
            <Carousel
              height="140px"
              grab-cursor
              draggable
              arrow="always"
              dotPlacement="top"
              autoplay={false}
              speed={400}
            >
              <div className="slide s1">拖拽切换 1</div>
              <div className="slide s2">拖拽切换 2</div>
              <div className="slide s3">拖拽切换 3</div>
            </Carousel>
          </div>
          <div>
            <p className="demo-label">mousewheel + keyboard（点击区域后滚轮 / 方向键）</p>
            <Carousel
              height="140px"
              mousewheel
              keyboard
              arrow="hover"
              autoplay={false}
              pagination={{ type: 'fraction' }}
            >
              <div className="slide s4">滚轮 / 键盘 1</div>
              <div className="slide s5">滚轮 / 键盘 2</div>
              <div className="slide s6">滚轮 / 键盘 3</div>
              <div className="slide s1">滚轮 / 键盘 4</div>
            </Carousel>
            <p className="hint">先点击走马灯获得焦点，再用方向键或滚轮切换。</p>
          </div>
        </div>
    </>
  )
}`,
};
export const methodsCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Button, Carousel, CarouselItem } from 'yp-plus'

const current = ref(0)
const carRef = ref<{ prev: () => void; next: () => void; slideTo: (i: number) => void; setActiveItem: (name: string | number) => void
} | null>(null)
function onChange(cur: number, prev: number) { console.log('change', cur, 'from', prev)
}
</script>

<template>
  <div>
    <div class="toolbar">
      <YpButton size="sm" @click="carRef?.prev">上一张</YpButton>
      <YpButton size="sm" @click="carRef?.next">下一张</YpButton>
      <YpButton size="sm" @click="carRef?.slideTo(0)">第 1 张</YpButton>
      <YpButton size="sm" @click="carRef?.setActiveItem('banner-c')"
        >name=banner-c</YpButton
      >
      <span class="hint" style="margin: 0">当前索引：{{ current }}</span>
    </div>
    <YpCarousel
      ref="carRef"
      v-model="current"
      height="150px"
      arrow="never"
      :loop="false"
      :autoplay="false"
      keyboard
      @change="onChange"
    >
      <YpCarouselItem name="banner-a" label="A">
        <div class="slide s1">A · name=banner-a</div>
      </YpCarouselItem>
      <YpCarouselItem name="banner-b" label="B">
        <div class="slide s2">B · name=banner-b</div>
      </YpCarouselItem>
      <YpCarouselItem name="banner-c" label="C">
        <div class="slide s3">C · name=banner-c</div>
      </YpCarouselItem>
      <YpCarouselItem name="banner-d" label="D">
        <div class="slide s4">D · name=banner-d</div>
      </YpCarouselItem>
    </YpCarousel>
    <p class="hint">
      <code>v-model</code> 受控；<code>loop=false</code>；支持
      <code>keyboard</code> 方向键；可通过 expose /
      <code>setActiveItem</code> 跳转。
    </p>
  </div>
</template>

<style scoped src="./shared.css"></style>

<style scoped>
.slide {
  min-height: 150px;
  font-size: 18px;
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Button, Carousel, CarouselItem } from 'yp-ui'

const current = ref(0)
const carRef = ref<{ prev: () => void; next: () => void; slideTo: (i: number) => void; setActiveItem: (name: string | number) => void
} | null>(null)
function onChange(cur: number, prev: number) { console.log('change', cur, 'from', prev)
}
</script>

<template>
  <div>
    <div class="toolbar">
      <yp-button size="sm" @click="carRef?.prev">上一张</yp-button>
      <yp-button size="sm" @click="carRef?.next">下一张</yp-button>
      <yp-button size="sm" @click="carRef?.slideTo(0)">第 1 张</yp-button>
      <yp-button size="sm" @click="carRef?.setActiveItem('banner-c')"
        >name=banner-c</yp-button
      >
      <span class="hint" style="margin: 0">当前索引：{{ current }}</span>
    </div>
    <yp-carousel
      ref="carRef"
      v-model="current"
      height="150px"
      arrow="never"
      :loop="false"
      :autoplay="false"
      keyboard
      @change="onChange"
    >
      <yp-carousel-item name="banner-a" label="A">
        <div class="slide s1">A · name=banner-a</div>
      </yp-carousel-item>
      <yp-carousel-item name="banner-b" label="B">
        <div class="slide s2">B · name=banner-b</div>
      </yp-carousel-item>
      <yp-carousel-item name="banner-c" label="C">
        <div class="slide s3">C · name=banner-c</div>
      </yp-carousel-item>
      <yp-carousel-item name="banner-d" label="D">
        <div class="slide s4">D · name=banner-d</div>
      </yp-carousel-item>
    </yp-carousel>
    <p class="hint">
      <code>v-model</code> 受控；<code>loop=false</code>；支持
      <code>keyboard</code> 方向键；可通过 expose /
      <code>setActiveItem</code> 跳转。
    </p>
  </div>
</template>

<style scoped src="./shared.css"></style>

<style scoped>
.slide {
  min-height: 150px;
  font-size: 18px;
}
</style>`,
  react: `import { useState } from 'react'
import { Button, Carousel, CarouselItem } from 'yp-react'

export function Demo() {
  const [current, setCurrent] = useState(0)
const carRef = ref<{ prev: () => void; next: () => void; slideTo: (i: number) => void; setActiveItem: (name: string | number) => void
  } | null>(null)
function onChange(cur: number, prev: number) { console.log('change', cur, 'from', prev)
  }
return (
    <>
      <div>
          <div className="toolbar">
            <Button size="sm" onClick={() => { carRef?.prev }}>上一张</Button>
            <Button size="sm" onClick={() => { carRef?.next }}>下一张</Button>
            <Button size="sm" onClick={() => { carRef?.slideTo(0) }}>第 1 张</Button>
            <Button size="sm" onClick={() => { carRef?.setActiveItem('banner-c') }}
              >name=banner-c</Button
            >
            <span className="hint" style="margin: 0">当前索引：{{ current }}</span>
          </div>
          <Carousel
            ref="carRef"
            value={current} onChange={setcurrent}
            height="150px"
            arrow="never"
            loop={false}
            autoplay={false}
            keyboard
            onChange={onChange}
          >
            <CarouselItem name="banner-a" label="A">
              <div className="slide s1">A · name=banner-a</div>
            </CarouselItem>
            <CarouselItem name="banner-b" label="B">
              <div className="slide s2">B · name=banner-b</div>
            </CarouselItem>
            <CarouselItem name="banner-c" label="C">
              <div className="slide s3">C · name=banner-c</div>
            </CarouselItem>
            <CarouselItem name="banner-d" label="D">
              <div className="slide s4">D · name=banner-d</div>
            </CarouselItem>
          </Carousel>
          <p className="hint">
            <code>v-model</code> 受控；<code>loop=false</code>；支持
            <code>keyboard</code> 方向键；可通过 expose /
            <code>setActiveItem</code> 跳转。
          </p>
        </div>
    </>
  )
}`,
};
