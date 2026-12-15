<script setup lang="ts">
import { ref } from 'vue'

const current = ref(0)
const carRef = ref<{
  prev: () => void; next: () => void; slideTo: (i: number) => void; setActiveItem: (name: string | number) => void
} | null>(null)

function onChange(cur: number, prev: number) {
  console.log('change', cur, 'from', prev)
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
</style>
