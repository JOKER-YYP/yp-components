import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { LoadingBar } from 'yp-plus'
</script>

<template>
  <div class="demo-stack">
    <YpLoadingBar
      status="loading"
      :percent="40"
      keep-mounted
      style="position: relative"
    />
    <YpLoadingBar
      status="loading"
      :percent="70"
      color="#722ed1"
      keep-mounted
      style="position: relative"
    />
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding-top: 8px;
}
.demo-stack :deep(.yp-loading-bar) {
  position: relative;
  opacity: 1;
}
</style>`,
  vue2: `<script>
import { LoadingBar } from 'yp-ui'
</script>

<template>
  <div class="demo-stack">
    <yp-loading-bar
      status="loading"
      :percent="40"
      keep-mounted
      style="position: relative"
    />
    <yp-loading-bar
      status="loading"
      :percent="70"
      color="#722ed1"
      keep-mounted
      style="position: relative"
    />
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding-top: 8px;
}
.demo-stack :deep(.yp-loading-bar) {
  position: relative;
  opacity: 1;
}
</style>`,
  react: `import { LoadingBar } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-stack">
          <LoadingBar
            status="loading"
            percent={40}
            keep-mounted
            style="position: relative" />
          <LoadingBar
            status="loading"
            percent={70}
            color="#722ed1"
            keep-mounted
            style="position: relative" />
        </div>
    </>
  )
}`,
};
export const imperativeCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Button, Space, loadingBar } from 'yp-plus'

const started = ref(false)
function onStart() { loadingBar.start() 
started.value = true }
function onFinish() { loadingBar.finish() 
started.value = false }
function onError() { loadingBar.error() 
started.value = false }
</script>

<template>
  <YpSpace>
    <YpButton theme="primary" @click="onStart">start</YpButton>
    <YpButton :disabled="!started" @click="onFinish">finish</YpButton>
    <YpButton theme="danger" @click="onError">error</YpButton>
  </YpSpace>
</template>`,
  vue2: `<script>
import { ref } from 'vue'
import { Button, Space, loadingBar } from 'yp-ui'

const started = ref(false)
function onStart() { loadingBar.start() 
started.value = true }
function onFinish() { loadingBar.finish() 
started.value = false }
function onError() { loadingBar.error() 
started.value = false }
</script>

<template>
  <yp-space>
    <yp-button theme="primary" @click="onStart">start</yp-button>
    <yp-button :disabled="!started" @click="onFinish">finish</yp-button>
    <yp-button theme="danger" @click="onError">error</yp-button>
  </yp-space>
</template>`,
  react: `import { useState } from 'react'
import { Button, Space, loadingBar } from 'yp-react'

export function Demo() {
  const [started, setStarted] = useState(false)
function onStart() { loadingBar.start() 
started.value = true }
function onFinish() { loadingBar.finish() 
started.value = false }
function onError() { loadingBar.error() 
started.value = false }
return (
    <>
      <Space>
          <Button theme="primary" onClick={onStart}>start</Button>
          <Button disabled={!started} onClick={onFinish}>finish</Button>
          <Button theme="danger" onClick={onError}>error</Button>
        </Space>
    </>
  )
}`,
};
export const nprogressCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, Space, loadingBar } from 'yp-plus'

function onSet() { loadingBar.set(0.4) }
function onInc() { loadingBar.inc() }
function onDone() { loadingBar.done() }
function onConfig() { loadingBar.configure({ color: '#13c2c2', height: 3, showSpinner: true, trickleSpeed: 400, }) 
loadingBar.start() 
setTimeout(() => loadingBar.done(), 1800) }
</script>

<template>
  <YpSpace wrap>
    <YpButton @click="onSet">set(0.4)</YpButton>
    <YpButton @click="onInc">inc</YpButton>
    <YpButton theme="primary" @click="onDone">done</YpButton>
    <YpButton @click="onConfig">configure + start</YpButton>
  </YpSpace>
</template>`,
  vue2: `<script>
import { Button, Space, loadingBar } from 'yp-ui'

function onSet() { loadingBar.set(0.4) }
function onInc() { loadingBar.inc() }
function onDone() { loadingBar.done() }
function onConfig() { loadingBar.configure({ color: '#13c2c2', height: 3, showSpinner: true, trickleSpeed: 400, }) 
loadingBar.start() 
setTimeout(() => loadingBar.done(), 1800) }
</script>

<template>
  <yp-space wrap>
    <yp-button @click="onSet">set(0.4)</yp-button>
    <yp-button @click="onInc">inc</yp-button>
    <yp-button theme="primary" @click="onDone">done</yp-button>
    <yp-button @click="onConfig">configure + start</yp-button>
  </yp-space>
</template>`,
  react: `import { Button, Space, loadingBar } from 'yp-react'

export function Demo() {
  function onSet() { loadingBar.set(0.4) }
function onInc() { loadingBar.inc() }
function onDone() { loadingBar.done() }
function onConfig() { loadingBar.configure({ color: '#13c2c2', height: 3, showSpinner: true, trickleSpeed: 400, }) 
loadingBar.start() 
setTimeout(() => loadingBar.done(), 1800) }
return (
    <>
      <Space wrap>
          <Button onClick={onSet}>set(0.4)</Button>
          <Button onClick={onInc}>inc</Button>
          <Button theme="primary" onClick={onDone}>done</Button>
          <Button onClick={onConfig}>configure + start</Button>
        </Space>
    </>
  )
}`,
};
export const statusCodes: DemoCodes = {
  vue3: `<script setup>
import { LoadingBar } from 'yp-plus'
</script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <span>loading</span>
      <YpLoadingBar status="loading" :percent="60" keep-mounted />
    </div>
    <div class="demo-row">
      <span>success</span> <YpLoadingBar status="success" keep-mounted />
    </div>
    <div class="demo-row">
      <span>error</span> <YpLoadingBar status="error" keep-mounted />
    </div>
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.demo-row {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.demo-row span {
  color: var(--yp-color-text-secondary, #86909c);
  font-size: 13px;
}
.demo-row :deep(.yp-loading-bar) {
  position: relative;
  opacity: 1;
}
</style>`,
  vue2: `<script>
import { LoadingBar } from 'yp-ui'
</script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <span>loading</span>
      <yp-loading-bar status="loading" :percent="60" keep-mounted />
    </div>
    <div class="demo-row">
      <span>success</span> <yp-loading-bar status="success" keep-mounted />
    </div>
    <div class="demo-row">
      <span>error</span> <yp-loading-bar status="error" keep-mounted />
    </div>
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.demo-row {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.demo-row span {
  color: var(--yp-color-text-secondary, #86909c);
  font-size: 13px;
}
.demo-row :deep(.yp-loading-bar) {
  position: relative;
  opacity: 1;
}
</style>`,
  react: `import { LoadingBar } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-stack">
          <div className="demo-row">
            <span>loading</span>
            <LoadingBar status="loading" percent={60} keep-mounted />
          </div>
          <div className="demo-row">
            <span>success</span> <LoadingBar status="success" keep-mounted />
          </div>
          <div className="demo-row">
            <span>error</span> <LoadingBar status="error" keep-mounted />
          </div>
        </div>
    </>
  )
}`,
};
