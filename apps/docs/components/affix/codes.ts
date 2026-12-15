import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Affix, Button } from 'yp-plus'

const top = ref(80);
</script>

<template>
  <div class="demo-affix-basic">
    <YpAffix :offset-top="top">
      <YpButton type="primary" @click="top += 10"
        >距顶 {{ top }}px 固钉</YpButton
      >
    </YpAffix>
  </div>
</template>

<style scoped>
.demo-affix-basic {
  min-height: 120px;
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Affix, Button } from 'yp-ui'

const top = ref(80);
</script>

<template>
  <div class="demo-affix-basic">
    <yp-affix :offset-top="top">
      <yp-button type="primary" @click="top += 10"
        >距顶 {{ top }}px 固钉</yp-button
      >
    </yp-affix>
  </div>
</template>

<style scoped>
.demo-affix-basic {
  min-height: 120px;
}
</style>`,
  react: `import { useState } from 'react'
import { Affix, Button } from 'yp-react'

export function Demo() {
  const [top, setTop] = useState(80)
  ;
  return (
    <>
      <div className="demo-affix-basic">
          <Affix offsetTop={top}>
            <Button type="primary" onClick={() => { top += 10 }}
              >距顶 {{ top }}px 固钉</Button
            >
          </Affix>
        </div>
    </>
  )
}`,
};

export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { Affix, Button } from 'yp-plus'
</script>

<template>
  <div class="demo-affix-bottom">
    <p class="hint">向下滚动页面，按钮会吸底固定。</p>
    <div class="spacer" />
    <YpAffix position="bottom" :offset="24">
      <YpButton type="primary">距底 24px 固钉</YpButton>
    </YpAffix>
  </div>
</template>

<style scoped>
.demo-affix-bottom .hint {
  margin: 0 0 12px;
  color: var(--yp-color-text-secondary, #666);
  font-size: 13px;
}
.spacer {
  height: 40px;
}
</style>`,
  vue2: `<script>
import { Affix, Button } from 'yp-ui'
</script>

<template>
  <div class="demo-affix-bottom">
    <p class="hint">向下滚动页面，按钮会吸底固定。</p>
    <div class="spacer" />
    <yp-affix position="bottom" :offset="24">
      <yp-button type="primary">距底 24px 固钉</yp-button>
    </yp-affix>
  </div>
</template>

<style scoped>
.demo-affix-bottom .hint {
  margin: 0 0 12px;
  color: var(--yp-color-text-secondary, #666);
  font-size: 13px;
}
.spacer {
  height: 40px;
}
</style>`,
  react: `import { Affix, Button } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-affix-bottom">
          <p className="hint">向下滚动页面，按钮会吸底固定。</p>
          <div className="spacer" />
          <Affix position="bottom" offset={24}>
            <Button type="primary">距底 24px 固钉</Button>
          </Affix>
        </div>
    </>
  )
}`,
};

export const containerCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Affix, Button } from 'yp-plus'

const box = ref(null)
/** 必须返回 HTMLElement；模板里  => box 会拿到 Ref / 首屏 null */
function getContainer() { return box.value
}
</script>

<template>
  <div ref="box" class="affix-scroll">
    <div class="affix-scroll__inner">
      <YpAffix :offset-top="12" :container="getContainer" :z-index="10">
        <YpButton type="primary">固定在滚动容器顶部</YpButton>
      </YpAffix>
      <p v-for="n in 12" :key="n" class="line">滚动内容 {{ n }}</p>
    </div>
  </div>
</template>

<style scoped>
.affix-scroll {
  position: relative;
  height: 220px;
  overflow: auto;
  border: 1px solid var(--yp-color-border, #d9d9d9);
  border-radius: 6px;
  background: var(--yp-color-fill-quaternary, #fafafa);
}
.affix-scroll__inner {
  min-height: 480px;
  padding: 12px;
}
.line {
  margin: 12px 0;
  color: var(--yp-color-text-secondary, #666);
  font-size: 13px;
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Affix, Button } from 'yp-ui'

const box = ref(null)
/** 必须返回 HTMLElement；模板里  => box 会拿到 Ref / 首屏 null */
function getContainer() { return box.value
}
</script>

<template>
  <div ref="box" class="affix-scroll">
    <div class="affix-scroll__inner">
      <yp-affix :offset-top="12" :container="getContainer" :z-index="10">
        <yp-button type="primary">固定在滚动容器顶部</yp-button>
      </yp-affix>
      <p v-for="n in 12" :key="n" class="line">滚动内容 {{ n }}</p>
    </div>
  </div>
</template>

<style scoped>
.affix-scroll {
  position: relative;
  height: 220px;
  overflow: auto;
  border: 1px solid var(--yp-color-border, #d9d9d9);
  border-radius: 6px;
  background: var(--yp-color-fill-quaternary, #fafafa);
}
.affix-scroll__inner {
  min-height: 480px;
  padding: 12px;
}
.line {
  margin: 12px 0;
  color: var(--yp-color-text-secondary, #666);
  font-size: 13px;
}
</style>`,
  react: `import { useState } from 'react'
import { Affix, Button } from 'yp-react'

export function Demo() {
  const [box, setBox] = useState(null)
  /** 必须返回 HTMLElement；模板里  => box 会拿到 Ref / 首屏 null */
  function getContainer() { return box.value
  }
  return (
    <>
      <div ref="box" className="affix-scroll">
          <div className="affix-scroll__inner">
            <Affix offsetTop={12} container={getContainer} zIndex={10}>
              <Button type="primary">固定在滚动容器顶部</Button>
            </Affix>
            <p :key="n" className="line">滚动内容 {{ n }}</p>
          </div>
        </div>
    </>
  )
}`,
};

export const boundaryCodes: DemoCodes = {
  vue3: `<script setup>
import { Affix, Button } from 'yp-plus'
</script>

<template>
  <div class="affix-boundary">
    <YpAffix target=".affix-boundary" :offset="16">
      <YpButton type="primary">限制在容器内（EP target）</YpButton>
    </YpAffix>
  </div>
</template>

<style scoped>
.affix-boundary {
  height: 280px;
  padding: 16px;
  border-radius: 6px;
  background: color-mix(in srgb, var(--yp-color-primary, #1677ff) 12%, #fff);
  text-align: center;
}
</style>`,
  vue2: `<script>
import { Affix, Button } from 'yp-ui'
</script>

<template>
  <div class="affix-boundary">
    <yp-affix target=".affix-boundary" :offset="16">
      <yp-button type="primary">限制在容器内（EP target）</yp-button>
    </yp-affix>
  </div>
</template>

<style scoped>
.affix-boundary {
  height: 280px;
  padding: 16px;
  border-radius: 6px;
  background: color-mix(in srgb, var(--yp-color-primary, #1677ff) 12%, #fff);
  text-align: center;
}
</style>`,
  react: `import { Affix, Button } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="affix-boundary">
          <Affix target=".affix-boundary" offset={16}>
            <Button type="primary">限制在容器内（EP target）</Button>
          </Affix>
        </div>
    </>
  )
}`,
};

export const callbackCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Affix, Button } from 'yp-plus'

const affixed = ref(false);
</script>

<template>
  <div class="demo-affix-cb">
    <YpAffix
      :offset-top="120"
      @change="(v) => (affixed = v)"
      @fixed-change="(_v, ctx) => console.log('fixed-change', ctx)"
    >
      <YpButton :type="affixed ? 'success' : 'primary'">
        {{ affixed ? "已固定" : "滚动至距顶 120px 固定" }}
      </YpButton>
    </YpAffix>
  </div>
</template>

<style scoped>
.demo-affix-cb {
  min-height: 80px;
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Affix, Button } from 'yp-ui'

const affixed = ref(false);
</script>

<template>
  <div class="demo-affix-cb">
    <yp-affix
      :offset-top="120"
      @change="(v) => (affixed = v)"
      @fixed-change="(_v, ctx) => console.log('fixed-change', ctx)"
    >
      <yp-button :type="affixed ? 'success' : 'primary'">
        {{ affixed ? "已固定" : "滚动至距顶 120px 固定" }}
      </yp-button>
    </yp-affix>
  </div>
</template>

<style scoped>
.demo-affix-cb {
  min-height: 80px;
}
</style>`,
  react: `import { useState } from 'react'
import { Affix, Button } from 'yp-react'

export function Demo() {
  const [affixed, setAffixed] = useState(false)
  ;
  return (
    <>
      <div className="demo-affix-cb">
          <Affix
            offsetTop={120}
            @change="(v) => (affixed = v)"
            @fixed-change="(_v, ctx) => console.log('fixed-change', ctx)"
          >
            <Button type={affixed ? 'success' : 'primary'}>
              {{ affixed ? "已固定" : "滚动至距顶 120px 固定" }}
            </Button>
          </Affix>
        </div>
    </>
  )
}`,
};
