import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { Marquee } from 'yp-plus'

const text =
  "欢迎使用 YP 组件库 · Marquee 跑马灯支持多方向滚动、自动铺满与悬停暂停";
</script>

<template>
  <YpMarquee :speed="60">
    <span class="item">{{ text }}</span>
  </YpMarquee>
</template>

<style scoped>
.item {
  padding-right: 48px;
  color: var(--yp-color-text);
}
</style>`,
  vue2: `<script>
import { Marquee } from 'yp-ui'

const text =
  "欢迎使用 YP 组件库 · Marquee 跑马灯支持多方向滚动、自动铺满与悬停暂停";
</script>

<template>
  <yp-marquee :speed="60">
    <span class="item">{{ text }}</span>
  </yp-marquee>
</template>

<style scoped>
.item {
  padding-right: 48px;
  color: var(--yp-color-text);
}
</style>`,
  react: `import { Marquee } from 'yp-react'

export function Demo() {
  const text =
    "欢迎使用 YP 组件库 · Marquee 跑马灯支持多方向滚动、自动铺满与悬停暂停";
  return (
    <>
      <Marquee speed={60}>
          <span className="item">{{ text }}</span>
        </Marquee>
    </>
  )
}`,
};
export const autoFillCodes: DemoCodes = {
  vue3: `<script setup>
import { Marquee } from 'yp-plus'

const text = "自动铺满 · Auto Fill";
</script>

<template>
  <YpMarquee :speed="40" auto-fill>
    <span class="chip">{{ text }}</span>
  </YpMarquee>
</template>

<style scoped>
.chip {
  display: inline-flex;
  align-items: center;
  height: 28px;
  padding: 0 12px;
  margin-right: 12px;
  border-radius: 999px;
  background: var(--yp-color-fill-secondary, #f5f5f5);
  color: var(--yp-color-text);
  font-size: 13px;
}
</style>`,
  vue2: `<script>
import { Marquee } from 'yp-ui'

const text = "自动铺满 · Auto Fill";
</script>

<template>
  <yp-marquee :speed="40" auto-fill>
    <span class="chip">{{ text }}</span>
  </yp-marquee>
</template>

<style scoped>
.chip {
  display: inline-flex;
  align-items: center;
  height: 28px;
  padding: 0 12px;
  margin-right: 12px;
  border-radius: 999px;
  background: var(--yp-color-fill-secondary, #f5f5f5);
  color: var(--yp-color-text);
  font-size: 13px;
}
</style>`,
  react: `import { Marquee } from 'yp-react'

export function Demo() {
  const text = "自动铺满 · Auto Fill";
  return (
    <>
      <Marquee speed={40} auto-fill>
          <span className="chip">{{ text }}</span>
        </Marquee>
    </>
  )
}`,
};
export const directionCodes: DemoCodes = {
  vue3: `<script setup>
import { Marquee } from 'yp-plus'

const text = "方向演示 · Direction Demo · 左右上下均可滚动";
</script>

<template>
  <div class="stack">
    <div>
      <div class="label">left / horizontal</div>
      <YpMarquee direction="left" :speed="50">
        <span class="item">{{ text }}</span>
      </YpMarquee>
    </div>
    <div>
      <div class="label">right</div>
      <YpMarquee direction="right" :speed="50">
        <span class="item">{{ text }}</span>
      </YpMarquee>
    </div>
    <div>
      <div class="label">up / vertical</div>
      <YpMarquee direction="vertical" :speed="30" class="vertical">
        <span class="item">第一条公告：系统将于今晚维护</span>
        <span class="item">第二条公告：新版本功能已上线</span>
        <span class="item">第三条公告：欢迎反馈使用体验</span>
      </YpMarquee>
    </div>
  </div>
</template>

<style scoped>
.stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.label {
  margin-bottom: 6px;
  font-size: 12px;
  color: var(--yp-color-text-secondary, #666);
}
.item {
  padding-right: 40px;
}
.vertical {
  height: 36px;
  border: 1px solid var(--yp-color-border, #e5e5e5);
  border-radius: 6px;
  padding: 0 12px;
}
.vertical .item {
  display: block;
  padding-right: 0;
  line-height: 36px;
}
</style>`,
  vue2: `<script>
import { Marquee } from 'yp-ui'

const text = "方向演示 · Direction Demo · 左右上下均可滚动";
</script>

<template>
  <div class="stack">
    <div>
      <div class="label">left / horizontal</div>
      <yp-marquee direction="left" :speed="50">
        <span class="item">{{ text }}</span>
      </yp-marquee>
    </div>
    <div>
      <div class="label">right</div>
      <yp-marquee direction="right" :speed="50">
        <span class="item">{{ text }}</span>
      </yp-marquee>
    </div>
    <div>
      <div class="label">up / vertical</div>
      <yp-marquee direction="vertical" :speed="30" class="vertical">
        <span class="item">第一条公告：系统将于今晚维护</span>
        <span class="item">第二条公告：新版本功能已上线</span>
        <span class="item">第三条公告：欢迎反馈使用体验</span>
      </yp-marquee>
    </div>
  </div>
</template>

<style scoped>
.stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.label {
  margin-bottom: 6px;
  font-size: 12px;
  color: var(--yp-color-text-secondary, #666);
}
.item {
  padding-right: 40px;
}
.vertical {
  height: 36px;
  border: 1px solid var(--yp-color-border, #e5e5e5);
  border-radius: 6px;
  padding: 0 12px;
}
.vertical .item {
  display: block;
  padding-right: 0;
  line-height: 36px;
}
</style>`,
  react: `import { Marquee } from 'yp-react'

export function Demo() {
  const text = "方向演示 · Direction Demo · 左右上下均可滚动";
  return (
    <>
      <div className="stack">
          <div>
            <div className="label">left / horizontal</div>
            <Marquee direction="left" speed={50}>
              <span className="item">{{ text }}</span>
            </Marquee>
          </div>
          <div>
            <div className="label">right</div>
            <Marquee direction="right" speed={50}>
              <span className="item">{{ text }}</span>
            </Marquee>
          </div>
          <div>
            <div className="label">up / vertical</div>
            <Marquee direction="vertical" speed={30} className="vertical">
              <span className="item">第一条公告：系统将于今晚维护</span>
              <span className="item">第二条公告：新版本功能已上线</span>
              <span className="item">第三条公告：欢迎反馈使用体验</span>
            </Marquee>
          </div>
        </div>
    </>
  )
}`,
};
export const gradientCodes: DemoCodes = {
  vue3: `<script setup>
import { Marquee } from 'yp-plus'

const text =
  "开启 gradient 后两端淡出，适合嵌在浅色卡片或公告条中 · React-fast-marquee 同款体验";
</script>

<template>
  <div class="wrap">
    <YpMarquee :speed="55" gradient :gradient-width="80">
      <span class="item">{{ text }}</span>
    </YpMarquee>
  </div>
</template>

<style scoped>
.wrap {
  padding: 12px 0;
  background: var(--yp-color-bg, #fff);
  border: 1px solid var(--yp-color-border, #e5e5e5);
  border-radius: 8px;
}
.item {
  padding-right: 48px;
}
</style>`,
  vue2: `<script>
import { Marquee } from 'yp-ui'

const text =
  "开启 gradient 后两端淡出，适合嵌在浅色卡片或公告条中 · React-fast-marquee 同款体验";
</script>

<template>
  <div class="wrap">
    <yp-marquee :speed="55" gradient :gradient-width="80">
      <span class="item">{{ text }}</span>
    </yp-marquee>
  </div>
</template>

<style scoped>
.wrap {
  padding: 12px 0;
  background: var(--yp-color-bg, #fff);
  border: 1px solid var(--yp-color-border, #e5e5e5);
  border-radius: 8px;
}
.item {
  padding-right: 48px;
}
</style>`,
  react: `import { Marquee } from 'yp-react'

export function Demo() {
  const text =
    "开启 gradient 后两端淡出，适合嵌在浅色卡片或公告条中 · React-fast-marquee 同款体验";
  return (
    <>
      <div className="wrap">
          <Marquee speed={55} gradient gradientWidth={80}>
            <span className="item">{{ text }}</span>
          </Marquee>
        </div>
    </>
  )
}`,
};
export const controlsCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Button, Marquee } from 'yp-plus'

const playing = ref(true)
const marqueeRef = ref<{ play: () => void; pause: () => void } | null>(null)
function toggle() { if (playing.value) { marqueeRef.value?.pause() 
playing.value = false }
else {

marqueeRef.value?.play() 
playing.value = true }
}
</script>

<template>
  <div class="demo">
    <div class="actions">
      <YpButton size="small" @click="toggle">
        {{ playing ? "暂停" : "播放" }}
      </YpButton>
      <YpButton size="small" @click="marqueeRef?.pause">pause</YpButton>
      <YpButton size="small" type="primary" @click="marqueeRef?.play">
        play
      </YpButton>
    </div>
    <YpMarquee
      ref="marqueeRef"
      v-model:play="playing"
      :speed="70"
      :pause-on-hover="false"
    >
      <span class="item"
        >可通过 v-model:play 或 expose 的 play / pause 控制</span
      >
    </YpMarquee>
  </div>
</template>

<style scoped>
.demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.item {
  padding-right: 48px;
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Button, Marquee } from 'yp-ui'

const playing = ref(true)
const marqueeRef = ref<{ play: () => void; pause: () => void } | null>(null)
function toggle() { if (playing.value) { marqueeRef.value?.pause() 
playing.value = false }
else {

marqueeRef.value?.play() 
playing.value = true }
}
</script>

<template>
  <div class="demo">
    <div class="actions">
      <yp-button size="small" @click="toggle">
        {{ playing ? "暂停" : "播放" }}
      </yp-button>
      <yp-button size="small" @click="marqueeRef?.pause">pause</yp-button>
      <yp-button size="small" type="primary" @click="marqueeRef?.play">
        play
      </yp-button>
    </div>
    <yp-marquee
      ref="marqueeRef"
      v-model:play="playing"
      :speed="70"
      :pause-on-hover="false"
    >
      <span class="item"
        >可通过 v-model:play 或 expose 的 play / pause 控制</span
      >
    </yp-marquee>
  </div>
</template>

<style scoped>
.demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.item {
  padding-right: 48px;
}
</style>`,
  react: `import { useState } from 'react'
import { Button, Marquee } from 'yp-react'

export function Demo() {
  const [playing, setPlaying] = useState(true)
const marqueeRef = ref<{ play: () => void; pause: () => void } | null>(null)
function toggle() { if (playing.value) { marqueeRef.value?.pause() 
playing.value = false }
else {

marqueeRef.value?.play() 
playing.value = true }
  }
return (
    <>
      <div className="demo">
          <div className="actions">
            <Button size="small" onClick={toggle}>
              {{ playing ? "暂停" : "播放" }}
            </Button>
            <Button size="small" onClick={() => { marqueeRef?.pause }}>pause</Button>
            <Button size="small" type="primary" onClick={() => { marqueeRef?.play }}>
              play
            </Button>
          </div>
          <Marquee
            ref="marqueeRef"
            play={playing} onPlayChange={setPlaying}
            speed={70}
            pauseOnHover={false}
          >
            <span className="item"
              >可通过 v-model:play 或 expose 的 play / pause 控制</span
            >
          </Marquee>
        </div>
    </>
  )
}`,
};
