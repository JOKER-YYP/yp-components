import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Button, Spin } from 'yp-plus'

const loading = ref(true);
</script>

<template>
  <YpSpin :spinning="loading"> <div class="box">内容区域</div> </YpSpin>
  <YpButton style="margin-top: 12px" @click="loading = !loading"
    >切换 loading</YpButton
  >
</template>

<style scoped>
.box {
  padding: 40px 24px;
  border: 1px dashed var(--yp-color-border);
  border-radius: 8px;
  min-height: 80px;
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Button, Spin } from 'yp-ui'

const loading = ref(true);
</script>

<template>
  <yp-spin :spinning="loading"> <div class="box">内容区域</div> </yp-spin>
  <yp-button style="margin-top: 12px" @click="loading = !loading"
    >切换 loading</yp-button
  >
</template>

<style scoped>
.box {
  padding: 40px 24px;
  border: 1px dashed var(--yp-color-border);
  border-radius: 8px;
  min-height: 80px;
}
</style>`,
  react: `import { useState } from 'react'
import { Button, Spin } from 'yp-react'

export function Demo() {
  const [loading, setLoading] = useState(true)
  ;
  return (
    <>
      <Spin spinning={loading}> <div className="box">内容区域</div> </Spin>
        <Button style="margin-top: 12px" onClick={() => { loading = !loading }}
          >切换 loading</Button
        >
    </>
  )
}`,
};
export const sizeCodes: DemoCodes = {
  vue3: `<script setup>
import { Spin } from 'yp-plus'
</script>

<template>
  <div class="demo-row">
    <YpSpin size="sm" tip="sm / small" />
    <YpSpin size="md" tip="md / medium" />
    <YpSpin size="lg" tip="lg / large" /> <YpSpin :size="48" tip="48px" />
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
  align-items: flex-start;
}
</style>`,
  vue2: `<script>
import { Spin } from 'yp-ui'
</script>

<template>
  <div class="demo-row">
    <yp-spin size="sm" tip="sm / small" />
    <yp-spin size="md" tip="md / medium" />
    <yp-spin size="lg" tip="lg / large" /> <yp-spin :size="48" tip="48px" />
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
  align-items: flex-start;
}
</style>`,
  react: `import { Spin } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-row">
          <Spin size="sm" tip="sm / small" />
          <Spin size="md" tip="md / medium" />
          <Spin size="lg" tip="lg / large" /> <Spin size={48}
tip="48px" />
        </div>
    </>
  )
}`,
};
export const tipCodes: DemoCodes = {
  vue3: `<script setup>
import { Spin } from 'yp-plus'
</script>

<template>
  <div class="demo-row">
    <YpSpin tip="加载中..." /> <YpSpin text="EP / TD text" />
    <YpSpin description="Naive description" />
    <YpSpin :spinning="true" :indicator="false" tip="仅文案（无转圈）">
      <div class="box box--empty" />
    </YpSpin>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
  align-items: stretch;
}
.box--empty {
  width: 140px;
  min-height: 88px;
  border: 1px dashed var(--yp-color-border);
  border-radius: 8px;
}
</style>`,
  vue2: `<script>
import { Spin } from 'yp-ui'
</script>

<template>
  <div class="demo-row">
    <yp-spin tip="加载中..." /> <yp-spin text="EP / TD text" />
    <yp-spin description="Naive description" />
    <yp-spin :spinning="true" :indicator="false" tip="仅文案（无转圈）">
      <div class="box box--empty" />
    </yp-spin>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
  align-items: stretch;
}
.box--empty {
  width: 140px;
  min-height: 88px;
  border: 1px dashed var(--yp-color-border);
  border-radius: 8px;
}
</style>`,
  react: `import { Spin } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-row">
          <Spin tip="加载中..." /> <Spin text="EP / TD text" />
          <Spin description="Naive description" />
          <Spin spinning={true} indicator={false}
tip="仅文案（无转圈）">
            <div className="box box--empty" />
          </Spin>
        </div>
    </>
  )
}`,
};
export const delayCodes: DemoCodes = {
  vue3: `<script setup>
import { ref, computed } from 'vue'
import { Button, Spin } from 'yp-plus'

const loading = ref(false)
const mode = ref('idle')
const statusText = computed(() => { if (!loading.value) return '点击下方按钮模拟请求' if (mode.value === 'short')
return '短请求中（通常看不到 Spin）…'
return '长请求中，500ms 后出现 Spin…' })
function run(ms: number, next: 'short' | 'long') { mode.value = next
loading.value = true
setTimeout(() => { loading.value = false
mode.value = 'idle' }, ms) }
function shortReq() { run(300, 'short') }
function longReq() { run(1500, 'long') }
</script>

<template>
  <YpSpin :spinning="loading" :delay="500">
    <div class="box">{{ statusText }}</div>
  </YpSpin>
  <div class="demo-row">
    <YpButton @click="shortReq">短请求 300ms（不出现加载）</YpButton>
    <YpButton type="primary" @click="longReq"
      >长请求 1500ms（延迟后出现）</YpButton
    >
  </div>
</template>

<style scoped>
.box {
  padding: 40px 24px;
  border: 1px dashed var(--yp-color-border);
  border-radius: 8px;
}
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 12px;
}
</style>`,
  vue2: `<script>
import { ref, computed } from 'vue'
import { Button, Spin } from 'yp-ui'

const loading = ref(false)
const mode = ref('idle')
const statusText = computed(() => { if (!loading.value) return '点击下方按钮模拟请求' if (mode.value === 'short')
return '短请求中（通常看不到 Spin）…'
return '长请求中，500ms 后出现 Spin…' })
function run(ms: number, next: 'short' | 'long') { mode.value = next
loading.value = true
setTimeout(() => { loading.value = false
mode.value = 'idle' }, ms) }
function shortReq() { run(300, 'short') }
function longReq() { run(1500, 'long') }
</script>

<template>
  <yp-spin :spinning="loading" :delay="500">
    <div class="box">{{ statusText }}</div>
  </yp-spin>
  <div class="demo-row">
    <yp-button @click="shortReq">短请求 300ms（不出现加载）</yp-button>
    <yp-button type="primary" @click="longReq"
      >长请求 1500ms（延迟后出现）</yp-button
    >
  </div>
</template>

<style scoped>
.box {
  padding: 40px 24px;
  border: 1px dashed var(--yp-color-border);
  border-radius: 8px;
}
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 12px;
}
</style>`,
  react: `import { useState } from 'react'
import { Button, Spin } from 'yp-react'

export function Demo() {
  const [loading, setLoading] = useState(false)
const [mode, setMode] = useState('idle')
const statusText = computed(() => { if (!loading.value) return '点击下方按钮模拟请求' if (mode.value === 'short')
return '短请求中（通常看不到 Spin）…'
return '长请求中，500ms 后出现 Spin…' })
function run(ms: number, next: 'short' | 'long') { mode.value = next
loading.value = true
setTimeout(() => { loading.value = false
mode.value = 'idle' }, ms) }
function shortReq() { run(300, 'short') }
function longReq() { run(1500, 'long') }
return (
    <>
      <Spin spinning={loading} delay={500}>
          <div className="box">{{ statusText }}</div>
        </Spin>
        <div className="demo-row">
          <Button onClick={shortReq}>短请求 300ms（不出现加载）</Button>
          <Button type="primary" onClick={longReq}
            >长请求 1500ms（延迟后出现）</Button
          >
        </div>
    </>
  )
}`,
};
export const fullscreenCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Button, Spin, createSpinService } from 'yp-plus'

const full = ref(false)
function openComponent() { full.value = true
setTimeout(() => { full.value = false }, 2000) }
function openService() { const inst = createSpinService({ tip: 'Loading', lock: true, background: 'rgba(255, 255, 255, 0.72)', }) 
setTimeout(() => inst.close(), 2000) }
</script>

<template>
  <div class="demo-row">
    <YpButton type="primary" @click="openComponent">组件全屏</YpButton>
    <YpButton @click="openService">服务式 Spin.service</YpButton>
  </div>
  <YpSpin
    v-if="full"
    :spinning="true"
    fullscreen
    lock
    tip="全屏加载中..."
    background="rgba(255, 255, 255, 0.72)"
  />
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Button, Spin, createSpinService } from 'yp-ui'

const full = ref(false)
function openComponent() { full.value = true
setTimeout(() => { full.value = false }, 2000) }
function openService() { const inst = createSpinService({ tip: 'Loading', lock: true, background: 'rgba(255, 255, 255, 0.72)', }) 
setTimeout(() => inst.close(), 2000) }
</script>

<template>
  <div class="demo-row">
    <yp-button type="primary" @click="openComponent">组件全屏</yp-button>
    <yp-button @click="openService">服务式 Spin.service</yp-button>
  </div>
  <yp-spin
    v-if="full"
    :spinning="true"
    fullscreen
    lock
    tip="全屏加载中..."
    background="rgba(255, 255, 255, 0.72)"
  />
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
</style>`,
  react: `import { useState } from 'react'
import { Button, Spin, createSpinService } from 'yp-react'

export function Demo() {
  const [full, setFull] = useState(false)
function openComponent() { full.value = true
setTimeout(() => { full.value = false }, 2000) }
function openService() { const inst = createSpinService({ tip: 'Loading', lock: true, background: 'rgba(255, 255, 255, 0.72)', }) 
setTimeout(() => inst.close(), 2000) }
return (
    <>
      <div className="demo-row">
          <Button type="primary" onClick={openComponent}>组件全屏</Button>
          <Button onClick={openService}>服务式 Spin.service</Button>
        </div>
        <Spin
          vIf="full"
          spinning={true}
          fullscreen
          lock
          tip="全屏加载中..."
          background="rgba(255, 255, 255, 0.72)" />
    </>
  )
}`,
};
export const percentCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Button, Spin } from 'yp-plus'

const percent = ref(50)
function tick() { percent.value = percent.value >= 100 ? 0 :
percent.value + 20 }
</script>

<template>
  <div class="demo-row">
    <YpSpin :percent="'auto'" tip="auto" /> <YpSpin :percent="30" tip="30%" />
    <YpSpin :percent="percent" :tip="\`\${percent}%\`" />
  </div>
  <YpButton style="margin-top: 12px" @click="tick">进度 +20</YpButton>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
  align-items: flex-start;
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Button, Spin } from 'yp-ui'

const percent = ref(50)
function tick() { percent.value = percent.value >= 100 ? 0 :
percent.value + 20 }
</script>

<template>
  <div class="demo-row">
    <yp-spin :percent="'auto'" tip="auto" /> <yp-spin :percent="30" tip="30%" />
    <yp-spin :percent="percent" :tip="\`\${percent}%\`" />
  </div>
  <yp-button style="margin-top: 12px" @click="tick">进度 +20</yp-button>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
  align-items: flex-start;
}
</style>`,
  react: `import { useState } from 'react'
import { Button, Spin } from 'yp-react'

export function Demo() {
  const [percent, setPercent] = useState(50)
function tick() { percent.value = percent.value >= 100 ? 0 :
percent.value + 20 }
return (
    <>
      <div className="demo-row">
          <Spin percent={'auto'}
tip="auto" /> <Spin percent={30}
tip="30%" />
          <Spin percent={percent}
tip={\`\${percent}%\`} />
        </div>
        <Button style="margin-top: 12px" onClick={tick}>进度 +20</Button>
    </>
  )
}`,
};
export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { Spin } from 'yp-plus'
</script>

<template>
  <div class="demo-col">
    <YpSpin
      :spinning="true"
      inherit-color
      class="inherit-demo"
      tip="inheritColor"
    >
      <div class="box">继承文字色</div>
    </YpSpin>
    <YpSpin :spinning="true" :show-overlay="false" tip="无遮罩">
      <div class="box">showOverlay=false</div>
    </YpSpin>
    <YpSpin>
      <template #indicator>
        <span class="custom-spinner" aria-hidden="true" />
      </template>
      <template #tip>自定义指示符</template>
      <div class="box">indicator slot</div>
    </YpSpin>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.box {
  padding: 32px 24px;
  border: 1px dashed var(--yp-color-border);
  border-radius: 8px;
}
.inherit-demo {
  color: var(--yp-color-danger);
}
.custom-spinner {
  display: inline-block;
  box-sizing: border-box;
  width: 28px;
  height: 28px;
  border: 3px solid transparent;
  border-top-color: var(--yp-color-primary);
  border-right-color: var(--yp-color-primary);
  border-radius: 50%;
  animation: yp-docs-spin 0.7s linear infinite;
}
@keyframes yp-docs-spin {
  to {
    transform: rotate(360deg);
  }
}
</style>`,
  vue2: `<script>
import { Spin } from 'yp-ui'
</script>

<template>
  <div class="demo-col">
    <yp-spin
      :spinning="true"
      inherit-color
      class="inherit-demo"
      tip="inheritColor"
    >
      <div class="box">继承文字色</div>
    </yp-spin>
    <yp-spin :spinning="true" :show-overlay="false" tip="无遮罩">
      <div class="box">showOverlay=false</div>
    </yp-spin>
    <yp-spin>
      <template #indicator>
        <span class="custom-spinner" aria-hidden="true" />
      </template>
      <template #tip>自定义指示符</template>
      <div class="box">indicator slot</div>
    </yp-spin>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.box {
  padding: 32px 24px;
  border: 1px dashed var(--yp-color-border);
  border-radius: 8px;
}
.inherit-demo {
  color: var(--yp-color-danger);
}
.custom-spinner {
  display: inline-block;
  box-sizing: border-box;
  width: 28px;
  height: 28px;
  border: 3px solid transparent;
  border-top-color: var(--yp-color-primary);
  border-right-color: var(--yp-color-primary);
  border-radius: 50%;
  animation: yp-docs-spin 0.7s linear infinite;
}
@keyframes yp-docs-spin {
  to {
    transform: rotate(360deg);
  }
}
</style>`,
  react: `import { Spin } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-col">
          <Spin
            spinning={true}
            inherit-color
            className="inherit-demo"
            tip="inheritColor"
          >
            <div className="box">继承文字色</div>
          </Spin>
          <Spin spinning={true} showOverlay={false}
tip="无遮罩">
            <div className="box">showOverlay=false</div>
          </Spin>
          <Spin>
            <>
              <span className="custom-spinner" aria-hidden="true" />
            </>
            <>自定义指示符</>
            <div className="box">indicator slot</div>
          </Spin>
        </div>
    </>
  )
}`,
};
