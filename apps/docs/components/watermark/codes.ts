import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { Watermark } from 'yp-plus'
</script>

<template>
  <YpWatermark content="YP Internal">
    <div class="box">内容区域</div>
  </YpWatermark>
</template>

<style scoped>
.box {
  height: 160px;
  padding: 16px;
  color: var(--yp-color-text-secondary, #5c6778);
  background: color-mix(in srgb, var(--yp-color-primary, #0052d9) 4%, #fff);
  border-radius: 8px;
}
</style>`,
  vue2: `<script>
import { Watermark } from 'yp-ui'
</script>

<template>
  <yp-watermark content="YP Internal">
    <div class="box">内容区域</div>
  </yp-watermark>
</template>

<style scoped>
.box {
  height: 160px;
  padding: 16px;
  color: var(--yp-color-text-secondary, #5c6778);
  background: color-mix(in srgb, var(--yp-color-primary, #0052d9) 4%, #fff);
  border-radius: 8px;
}
</style>`,
  react: `import { Watermark } from 'yp-react'

export function Demo() {
  return (
    <>
      <Watermark content="YP Internal">
          <div className="box">内容区域</div>
        </Watermark>
    </>
  )
}`,
};

export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { Watermark } from 'yp-plus'
</script>

<template>
  <YpWatermark
    :content="['YP UI', '机密文档']"
    :gap="[100, 100]"
    :font="{ fontSize: 14, color: 'rgba(0, 82, 217, 0.15)' }"
  >
    <div class="box" />
  </YpWatermark>
</template>

<style scoped>
.box {
  height: 160px;
  border-radius: 8px;
  background: #f8fafc;
}
</style>`,
  vue2: `<script>
import { Watermark } from 'yp-ui'
</script>

<template>
  <yp-watermark
    :content="['YP UI', '机密文档']"
    :gap="[100, 100]"
    :font="{ fontSize: 14, color: 'rgba(0, 82, 217, 0.15)' }"
  >
    <div class="box" />
  </yp-watermark>
</template>

<style scoped>
.box {
  height: 160px;
  border-radius: 8px;
  background: #f8fafc;
}
</style>`,
  react: `import { Watermark } from 'yp-react'

export function Demo() {
  return (
    <>
      <Watermark
          content={['YP UI', '机密文档']}
          gap={[100, 100]}
          font={{ fontSize: 14, color: 'rgba(0, 82, 217, 0.15)' }}
        >
          <div className="box" />
        </Watermark>
    </>
  )
}`,
};

export const imageCodes: DemoCodes = {
  vue3: `<script setup>
import { Watermark } from 'yp-plus'
</script>

<template>
  <YpWatermark
    image="https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg"
    :width="120"
    :height="32"
    content="YP UI"
    :gap="[140, 100]"
  >
    <div class="box">图片水印（加载失败时回退文字）</div>
  </YpWatermark>
</template>

<style scoped>
.box {
  height: 180px;
  padding: 16px;
  color: var(--yp-color-text-secondary, #5c6778);
  background: #f8fafc;
  border-radius: 8px;
}
</style>`,
  vue2: `<script>
import { Watermark } from 'yp-ui'
</script>

<template>
  <yp-watermark
    image="https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg"
    :width="120"
    :height="32"
    content="YP UI"
    :gap="[140, 100]"
  >
    <div class="box">图片水印（加载失败时回退文字）</div>
  </yp-watermark>
</template>

<style scoped>
.box {
  height: 180px;
  padding: 16px;
  color: var(--yp-color-text-secondary, #5c6778);
  background: #f8fafc;
  border-radius: 8px;
}
</style>`,
  react: `import { Watermark } from 'yp-react'

export function Demo() {
  return (
    <>
      <Watermark
          image="https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg"
          width={120}
          height={32}
          content="YP UI"
          gap={[140, 100]}
        >
          <div className="box">图片水印（加载失败时回退文字）</div>
        </Watermark>
    </>
  )
}`,
};

export const customCodes: DemoCodes = {
  vue3: `<script setup>
import { reactive } from 'vue'
import { Watermark } from 'yp-plus'

const cfg = reactive({ rotate: -22, gapX: 100, gapY: 100, alpha: 0.15, cross: false,
})
</script>

<template>
  <div class="wm-custom">
    <div class="controls">
      <label>
        <span>rotate</span>
        <input
          v-model.number="cfg.rotate"
          type="range"
          min="-90"
          max="90"
          step="1"
        />
        <em>{{ cfg.rotate }}°</em>
      </label>
      <label>
        <span>gapX</span>
        <input
          v-model.number="cfg.gapX"
          type="range"
          min="40"
          max="200"
          step="4"
        />
        <em>{{ cfg.gapX }}</em>
      </label>
      <label>
        <span>gapY</span>
        <input
          v-model.number="cfg.gapY"
          type="range"
          min="40"
          max="200"
          step="4"
        />
        <em>{{ cfg.gapY }}</em>
      </label>
      <label>
        <span>alpha</span>
        <input
          v-model.number="cfg.alpha"
          type="range"
          min="0.05"
          max="0.5"
          step="0.01"
        />
        <em>{{ cfg.alpha.toFixed(2) }}</em>
      </label>
      <label class="check">
        <input v-model="cfg.cross" type="checkbox" />
        <span>cross 交错铺满</span>
      </label>
    </div>
    <YpWatermark
      content="YP Watermark"
      :rotate="cfg.rotate"
      :gap="[cfg.gapX, cfg.gapY]"
      :alpha="cfg.alpha"
      :cross="cfg.cross"
      :font="{ fontSize: 16, color: '#000' }"
    >
      <div class="box" />
    </YpWatermark>
  </div>
</template>

<style scoped>
.wm-custom {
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
  min-width: 48px;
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
.check {
  grid-column: 1 / -1;
}
.box {
  height: 200px;
  border-radius: 8px;
  background: linear-gradient(180deg, #f8fafc, #eef2f7);
}
</style>`,
  vue2: `<script>
import { reactive } from 'vue'
import { Watermark } from 'yp-ui'

const cfg = reactive({ rotate: -22, gapX: 100, gapY: 100, alpha: 0.15, cross: false,
})
</script>

<template>
  <div class="wm-custom">
    <div class="controls">
      <label>
        <span>rotate</span>
        <input
          v-model.number="cfg.rotate"
          type="range"
          min="-90"
          max="90"
          step="1"
        />
        <em>{{ cfg.rotate }}°</em>
      </label>
      <label>
        <span>gapX</span>
        <input
          v-model.number="cfg.gapX"
          type="range"
          min="40"
          max="200"
          step="4"
        />
        <em>{{ cfg.gapX }}</em>
      </label>
      <label>
        <span>gapY</span>
        <input
          v-model.number="cfg.gapY"
          type="range"
          min="40"
          max="200"
          step="4"
        />
        <em>{{ cfg.gapY }}</em>
      </label>
      <label>
        <span>alpha</span>
        <input
          v-model.number="cfg.alpha"
          type="range"
          min="0.05"
          max="0.5"
          step="0.01"
        />
        <em>{{ cfg.alpha.toFixed(2) }}</em>
      </label>
      <label class="check">
        <input v-model="cfg.cross" type="checkbox" />
        <span>cross 交错铺满</span>
      </label>
    </div>
    <yp-watermark
      content="YP Watermark"
      :rotate="cfg.rotate"
      :gap="[cfg.gapX, cfg.gapY]"
      :alpha="cfg.alpha"
      :cross="cfg.cross"
      :font="{ fontSize: 16, color: '#000' }"
    >
      <div class="box" />
    </yp-watermark>
  </div>
</template>

<style scoped>
.wm-custom {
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
  min-width: 48px;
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
.check {
  grid-column: 1 / -1;
}
.box {
  height: 200px;
  border-radius: 8px;
  background: linear-gradient(180deg, #f8fafc, #eef2f7);
}
</style>`,
  react: `import { Watermark } from 'yp-react'

export function Demo() {
  const cfg = reactive({ rotate: -22, gapX: 100, gapY: 100, alpha: 0.15, cross: false,
  })
  return (
    <>
      <div className="wm-custom">
          <div className="controls">
            <label>
              <span>rotate</span>
              <input
                v-model.number="cfg.rotate"
                type="range"
                min="-90"
                max="90"
                step="1"
              />
              <em>{{ cfg.rotate }}°</em>
            </label>
            <label>
              <span>gapX</span>
              <input
                v-model.number="cfg.gapX"
                type="range"
                min="40"
                max="200"
                step="4"
              />
              <em>{{ cfg.gapX }}</em>
            </label>
            <label>
              <span>gapY</span>
              <input
                v-model.number="cfg.gapY"
                type="range"
                min="40"
                max="200"
                step="4"
              />
              <em>{{ cfg.gapY }}</em>
            </label>
            <label>
              <span>alpha</span>
              <input
                v-model.number="cfg.alpha"
                type="range"
                min="0.05"
                max="0.5"
                step="0.01"
              />
              <em>{{ cfg.alpha.toFixed(2) }}</em>
            </label>
            <label className="check">
              <input v-model="cfg.cross" type="checkbox" />
              <span>cross 交错铺满</span>
            </label>
          </div>
          <Watermark
            content="YP Watermark"
            rotate={cfg.rotate}
            gap={[cfg.gapX, cfg.gapY]}
            alpha={cfg.alpha}
            cross={cfg.cross}
            font={{ fontSize: 16, color: '#000' }}
          >
            <div className="box" />
          </Watermark>
        </div>
    </>
  )
}`,
};
