import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { BackTop } from 'yp-plus'

const box = ref(null)
/** 必须返回 HTMLElement；模板里  => box 会拿到 Ref */
function getContainer() { return box.value
}
</script>

<template>
  <div class="demo-back-top">
    <p class="hint">在下方区域内向下滚动，右下角会出现回到顶部按钮。</p>
    <div class="wrap">
      <div ref="box" class="scroll-box">
        <p v-for="n in 24" :key="n" class="line">滚动内容 {{ n }}</p>
      </div>
      <YpBackTop
        :container="getContainer"
        :visibility-height="40"
        :right="16"
        :bottom="16"
        :to="false"
      />
    </div>
  </div>
</template>

<style scoped>
.hint {
  margin: 0 0 12px;
  color: var(--yp-color-text-secondary, #666);
  font-size: 14px;
}
.wrap {
  position: relative;
  height: 240px;
}
.scroll-box {
  height: 100%;
  overflow: auto;
  border: 1px solid var(--yp-color-border, #d9d9d9);
  border-radius: 6px;
  padding: 12px;
  background: var(--yp-color-fill-quaternary, #fafafa);
}
.line {
  margin: 10px 0;
  font-size: 13px;
  color: var(--yp-color-text-secondary, #666);
}
.wrap :deep(.yp-back-top) {
  position: absolute !important;
  z-index: 20;
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { BackTop } from 'yp-ui'

const box = ref(null)
/** 必须返回 HTMLElement；模板里  => box 会拿到 Ref */
function getContainer() { return box.value
}
</script>

<template>
  <div class="demo-back-top">
    <p class="hint">在下方区域内向下滚动，右下角会出现回到顶部按钮。</p>
    <div class="wrap">
      <div ref="box" class="scroll-box">
        <p v-for="n in 24" :key="n" class="line">滚动内容 {{ n }}</p>
      </div>
      <yp-back-top
        :container="getContainer"
        :visibility-height="40"
        :right="16"
        :bottom="16"
        :to="false"
      />
    </div>
  </div>
</template>

<style scoped>
.hint {
  margin: 0 0 12px;
  color: var(--yp-color-text-secondary, #666);
  font-size: 14px;
}
.wrap {
  position: relative;
  height: 240px;
}
.scroll-box {
  height: 100%;
  overflow: auto;
  border: 1px solid var(--yp-color-border, #d9d9d9);
  border-radius: 6px;
  padding: 12px;
  background: var(--yp-color-fill-quaternary, #fafafa);
}
.line {
  margin: 10px 0;
  font-size: 13px;
  color: var(--yp-color-text-secondary, #666);
}
.wrap :deep(.yp-back-top) {
  position: absolute !important;
  z-index: 20;
}
</style>`,
  react: `import { useState } from 'react'
import { BackTop } from 'yp-react'

export function Demo() {
  const [box, setBox] = useState(null)
  /** 必须返回 HTMLElement；模板里  => box 会拿到 Ref */
  function getContainer() { return box.value
  }
return (
    <>
      <div className="demo-back-top">
          <p className="hint">在下方区域内向下滚动，右下角会出现回到顶部按钮。</p>
          <div className="wrap">
            <div ref="box" className="scroll-box">
              <p :key="n" className="line">滚动内容 {{ n }}</p>
            </div>
            <BackTop
              container={getContainer}
              visibilityHeight={40}
              right={16}
              bottom={16}
              to={false} />
          </div>
        </div>
    </>
  )
}`,
};
export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { BackTop } from 'yp-plus'

const box = ref(null)
function getContainer() { return box.value
}
</script>

<template>
  <div class="demo-back-top-pos">
    <p class="hint">自定义文案与主题；滚动演示区后出现。</p>
    <div class="wrap">
      <div ref="box" class="scroll-box">
        <p v-for="n in 20" :key="n" class="line">滚动内容 {{ n }}</p>
      </div>
      <YpBackTop
        :container="getContainer"
        :visibility-height="40"
        :right="16"
        :bottom="16"
        theme="primary"
        :to="false"
      >
        TOP
      </YpBackTop>
    </div>
  </div>
</template>

<style scoped>
.hint {
  margin: 0 0 12px;
  color: var(--yp-color-text-secondary, #666);
  font-size: 14px;
}
.wrap {
  position: relative;
  height: 220px;
}
.scroll-box {
  height: 100%;
  overflow: auto;
  border: 1px solid var(--yp-color-border, #d9d9d9);
  border-radius: 6px;
  padding: 12px;
  background: var(--yp-color-fill-quaternary, #fafafa);
}
.line {
  margin: 10px 0;
  font-size: 13px;
  color: var(--yp-color-text-secondary, #666);
}
.wrap :deep(.yp-back-top) {
  position: absolute !important;
  z-index: 20;
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { BackTop } from 'yp-ui'

const box = ref(null)
function getContainer() { return box.value
}
</script>

<template>
  <div class="demo-back-top-pos">
    <p class="hint">自定义文案与主题；滚动演示区后出现。</p>
    <div class="wrap">
      <div ref="box" class="scroll-box">
        <p v-for="n in 20" :key="n" class="line">滚动内容 {{ n }}</p>
      </div>
      <yp-back-top
        :container="getContainer"
        :visibility-height="40"
        :right="16"
        :bottom="16"
        theme="primary"
        :to="false"
      >
        TOP
      </yp-back-top>
    </div>
  </div>
</template>

<style scoped>
.hint {
  margin: 0 0 12px;
  color: var(--yp-color-text-secondary, #666);
  font-size: 14px;
}
.wrap {
  position: relative;
  height: 220px;
}
.scroll-box {
  height: 100%;
  overflow: auto;
  border: 1px solid var(--yp-color-border, #d9d9d9);
  border-radius: 6px;
  padding: 12px;
  background: var(--yp-color-fill-quaternary, #fafafa);
}
.line {
  margin: 10px 0;
  font-size: 13px;
  color: var(--yp-color-text-secondary, #666);
}
.wrap :deep(.yp-back-top) {
  position: absolute !important;
  z-index: 20;
}
</style>`,
  react: `import { useState } from 'react'
import { BackTop } from 'yp-react'

export function Demo() {
  const [box, setBox] = useState(null)
function getContainer() { return box.value
  }
return (
    <>
      <div className="demo-back-top-pos">
          <p className="hint">自定义文案与主题；滚动演示区后出现。</p>
          <div className="wrap">
            <div ref="box" className="scroll-box">
              <p :key="n" className="line">滚动内容 {{ n }}</p>
            </div>
            <BackTop
              container={getContainer}
              visibilityHeight={40}
              right={16}
              bottom={16}
              theme="primary"
              to={false}
            >
              TOP
            </BackTop>
          </div>
        </div>
    </>
  )
}`,
};
export const shapeCodes: DemoCodes = {
  vue3: `<script setup>
import { BackTop } from 'yp-plus'
</script>

<template>
  <div class="demo-back-top-shape">
    <YpBackTop :show="true" :offset="[0, 0]" :to="false" />
    <YpBackTop
      :show="true"
      shape="square"
      theme="primary"
      :offset="[0, 0]"
      :to="false"
    />
    <YpBackTop
      :show="true"
      theme="dark"
      size="sm"
      :offset="[0, 0]"
      :to="false"
    />
  </div>
</template>

<style scoped>
.demo-back-top-shape {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
  min-height: 48px;
}
.demo-back-top-shape :deep(.yp-back-top) {
  position: relative !important;
  right: auto !important;
  bottom: auto !important;
  display: inline-flex !important;
}
</style>`,
  vue2: `<script>
import { BackTop } from 'yp-ui'
</script>

<template>
  <div class="demo-back-top-shape">
    <yp-back-top :show="true" :offset="[0, 0]" :to="false" />
    <yp-back-top
      :show="true"
      shape="square"
      theme="primary"
      :offset="[0, 0]"
      :to="false"
    />
    <yp-back-top
      :show="true"
      theme="dark"
      size="sm"
      :offset="[0, 0]"
      :to="false"
    />
  </div>
</template>

<style scoped>
.demo-back-top-shape {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
  min-height: 48px;
}
.demo-back-top-shape :deep(.yp-back-top) {
  position: relative !important;
  right: auto !important;
  bottom: auto !important;
  display: inline-flex !important;
}
</style>`,
  react: `import { BackTop } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-back-top-shape">
          <BackTop show={true} offset={[0, 0]} to={false} />
          <BackTop
            show={true}
            shape="square"
            theme="primary"
            offset={[0, 0]}
            to={false} />
          <BackTop
            show={true}
            theme="dark"
            size="sm"
            offset={[0, 0]}
            to={false} />
        </div>
    </>
  )
}`,
};
export const containerCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { BackTop } from 'yp-plus'

const box = ref(null)
function getContainer() { return box.value
}
</script>

<template>
  <div class="wrap">
    <div ref="box" class="scroll-box">
      <p v-for="n in 20" :key="n" class="line">滚动内容 {{ n }}</p>
    </div>
    <YpBackTop
      :container="getContainer"
      :visibility-height="40"
      :right="16"
      :bottom="16"
      :duration="200"
      theme="primary"
      :to="false"
    />
  </div>
</template>

<style scoped>
.wrap {
  position: relative;
  height: 240px;
}
.scroll-box {
  height: 100%;
  overflow: auto;
  border: 1px solid var(--yp-color-border, #d9d9d9);
  border-radius: 6px;
  padding: 12px;
  background: var(--yp-color-fill-quaternary, #fafafa);
}
.line {
  margin: 10px 0;
  font-size: 13px;
  color: var(--yp-color-text-secondary, #666);
}
.wrap :deep(.yp-back-top) {
  position: absolute !important;
  z-index: 20;
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { BackTop } from 'yp-ui'

const box = ref(null)
function getContainer() { return box.value
}
</script>

<template>
  <div class="wrap">
    <div ref="box" class="scroll-box">
      <p v-for="n in 20" :key="n" class="line">滚动内容 {{ n }}</p>
    </div>
    <yp-back-top
      :container="getContainer"
      :visibility-height="40"
      :right="16"
      :bottom="16"
      :duration="200"
      theme="primary"
      :to="false"
    />
  </div>
</template>

<style scoped>
.wrap {
  position: relative;
  height: 240px;
}
.scroll-box {
  height: 100%;
  overflow: auto;
  border: 1px solid var(--yp-color-border, #d9d9d9);
  border-radius: 6px;
  padding: 12px;
  background: var(--yp-color-fill-quaternary, #fafafa);
}
.line {
  margin: 10px 0;
  font-size: 13px;
  color: var(--yp-color-text-secondary, #666);
}
.wrap :deep(.yp-back-top) {
  position: absolute !important;
  z-index: 20;
}
</style>`,
  react: `import { useState } from 'react'
import { BackTop } from 'yp-react'

export function Demo() {
  const [box, setBox] = useState(null)
function getContainer() { return box.value
  }
return (
    <>
      <div className="wrap">
          <div ref="box" className="scroll-box">
            <p :key="n" className="line">滚动内容 {{ n }}</p>
          </div>
          <BackTop
            container={getContainer}
            visibilityHeight={40}
            right={16}
            bottom={16}
            duration={200}
            theme="primary"
            to={false} />
        </div>
    </>
  )
}`,
};
