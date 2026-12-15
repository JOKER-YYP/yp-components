import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { NumberAnimation } from 'yp-plus'
</script>

<template>
  <div class="row">
    <div class="cell">
      <div class="label">基础</div>
      <YpNumberAnimation class="num" :from="0" :to="1680" />
    </div>
    <div class="cell">
      <div class="label">小数精度</div>
      <YpNumberAnimation
        class="num"
        :from="0"
        :to="98.76"
        :precision="2"
        :duration="1600"
      />
    </div>
  </div>
</template>

<style scoped>
.row {
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
}
.cell {
  min-width: 120px;
}
.label {
  margin-bottom: 6px;
  font-size: 12px;
  color: var(--yp-color-text-secondary, #666);
}
.num {
  font-size: 28px;
  font-weight: 600;
  color: var(--yp-color-text, #141a22);
}
</style>`,
  vue2: `<script>
import { NumberAnimation } from 'yp-ui'
</script>

<template>
  <div class="row">
    <div class="cell">
      <div class="label">基础</div>
      <yp-number-animation class="num" :from="0" :to="1680" />
    </div>
    <div class="cell">
      <div class="label">小数精度</div>
      <yp-number-animation
        class="num"
        :from="0"
        :to="98.76"
        :precision="2"
        :duration="1600"
      />
    </div>
  </div>
</template>

<style scoped>
.row {
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
}
.cell {
  min-width: 120px;
}
.label {
  margin-bottom: 6px;
  font-size: 12px;
  color: var(--yp-color-text-secondary, #666);
}
.num {
  font-size: 28px;
  font-weight: 600;
  color: var(--yp-color-text, #141a22);
}
</style>`,
  react: `import { NumberAnimation } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="row">
          <div className="cell">
            <div className="label">基础</div>
            <NumberAnimation className="num" from={0} to={1680} />
          </div>
          <div className="cell">
            <div className="label">小数精度</div>
            <NumberAnimation
              className="num"
              from={0}
              to={98.76}
              precision={2}
              duration={1600} />
          </div>
        </div>
    </>
  )
}`,
};
export const separatorCodes: DemoCodes = {
  vue3: `<script setup>
import { NumberAnimation } from 'yp-plus'
</script>

<template>
  <div class="row">
    <div class="cell">
      <div class="label">show-separator</div>
      <YpNumberAnimation
        class="num"
        :from="0"
        :to="112893"
        show-separator
        :duration="1800"
      />
    </div>
    <div class="cell">
      <div class="label">自定义 separator + 前后缀</div>
      <YpNumberAnimation
        class="num"
        :from="0"
        :to="1286500.5"
        :precision="1"
        separator=" "
        prefix="¥ "
        :duration="2000"
      />
    </div>
  </div>
</template>

<style scoped>
.row {
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
}
.cell {
  min-width: 160px;
}
.label {
  margin-bottom: 6px;
  font-size: 12px;
  color: var(--yp-color-text-secondary, #666);
}
.num {
  font-size: 28px;
  font-weight: 600;
}
</style>`,
  vue2: `<script>
import { NumberAnimation } from 'yp-ui'
</script>

<template>
  <div class="row">
    <div class="cell">
      <div class="label">show-separator</div>
      <yp-number-animation
        class="num"
        :from="0"
        :to="112893"
        show-separator
        :duration="1800"
      />
    </div>
    <div class="cell">
      <div class="label">自定义 separator + 前后缀</div>
      <yp-number-animation
        class="num"
        :from="0"
        :to="1286500.5"
        :precision="1"
        separator=" "
        prefix="¥ "
        :duration="2000"
      />
    </div>
  </div>
</template>

<style scoped>
.row {
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
}
.cell {
  min-width: 160px;
}
.label {
  margin-bottom: 6px;
  font-size: 12px;
  color: var(--yp-color-text-secondary, #666);
}
.num {
  font-size: 28px;
  font-weight: 600;
}
</style>`,
  react: `import { NumberAnimation } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="row">
          <div className="cell">
            <div className="label">show-separator</div>
            <NumberAnimation
              className="num"
              from={0}
              to={112893}
              show-separator
              duration={1800} />
          </div>
          <div className="cell">
            <div className="label">自定义 separator + 前后缀</div>
            <NumberAnimation
              className="num"
              from={0}
              to={1286500.5}
              precision={1}
              separator=" "
              prefix="¥ "
              duration={2000} />
          </div>
        </div>
    </>
  )
}`,
};
export const manualCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Button, NumberAnimation } from 'yp-plus'

const active = ref(false)
const animRef = ref<{ play: () => void } | null>(null)
const finished = ref(false)
function handlePlay() { finished.value = false
animRef.value?.play()
}
function handleActive() { finished.value = false
active.value = false
requestAnimationFrame(() => { active.value = true })
}
</script>

<template>
  <div class="demo">
    <div class="actions">
      <YpButton size="small" type="primary" @click="handlePlay">
        play
      </YpButton>
      <YpButton size="small" @click="handleActive">切换 active</YpButton>
      <span v-if="finished" class="tip">完成</span>
    </div>
    <YpNumberAnimation
      ref="animRef"
      class="num"
      :from="0"
      :to="2026"
      :active="active"
      show-separator
      :duration="1500"
      @finish="finished = true"
    />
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
  align-items: center;
}
.tip {
  font-size: 12px;
  color: var(--yp-color-success, #0f9f6e);
}
.num {
  font-size: 32px;
  font-weight: 600;
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Button, NumberAnimation } from 'yp-ui'

const active = ref(false)
const animRef = ref<{ play: () => void } | null>(null)
const finished = ref(false)
function handlePlay() { finished.value = false
animRef.value?.play()
}
function handleActive() { finished.value = false
active.value = false
requestAnimationFrame(() => { active.value = true })
}
</script>

<template>
  <div class="demo">
    <div class="actions">
      <yp-button size="small" type="primary" @click="handlePlay">
        play
      </yp-button>
      <yp-button size="small" @click="handleActive">切换 active</yp-button>
      <span v-if="finished" class="tip">完成</span>
    </div>
    <yp-number-animation
      ref="animRef"
      class="num"
      :from="0"
      :to="2026"
      :active="active"
      show-separator
      :duration="1500"
      @finish="finished = true"
    />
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
  align-items: center;
}
.tip {
  font-size: 12px;
  color: var(--yp-color-success, #0f9f6e);
}
.num {
  font-size: 32px;
  font-weight: 600;
}
</style>`,
  react: `import { useState } from 'react'
import { Button, NumberAnimation } from 'yp-react'

export function Demo() {
  const [active, setActive] = useState(false)
const [finished, setFinished] = useState(false)
const animRef = ref<{ play: () => void } | null>(null)
function handlePlay() { finished.value = false
animRef.value?.play()
  }
function handleActive() { finished.value = false
active.value = false
requestAnimationFrame(() => { active.value = true })
  }
return (
    <>
      <div className="demo">
          <div className="actions">
            <Button size="small" type="primary" onClick={handlePlay}>
              play
            </Button>
            <Button size="small" onClick={handleActive}>切换 active</Button>
            <span className="tip">完成</span>
          </div>
          <NumberAnimation
            ref="animRef"
            className="num"
            from={0}
            to={2026}
            active={active}
            show-separator
            duration={1500}
            onFinish={() => { finished = true }} />
        </div>
    </>
  )
}`,
};
export const tdAnimationCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Button, NumberAnimation } from 'yp-plus'

const start = ref(false)
const value = ref(56.32)
const refUp = ref<{ start: () => void } | null>(null)
</script>

<template>
  <div class="demo">
    <div class="actions">
      <YpButton size="small" type="primary" @click="start = true">
        Start
      </YpButton>
      <YpButton size="small" @click="value = 98.12">Update value</YpButton>
      <YpButton size="small" @click="refUp?.start">refs.start</YpButton>
    </div>
    <div class="label">Statistic animation</div>
    <YpNumberAnimation
      ref="refUp"
      class="num"
      :value="value"
      :animation="{ valueFrom: 0, duration: 2000 }"
      :animation-start="start"
      :decimal-places="2"
      suffix="%"
    />
  </div>
</template>

<style scoped>
.demo {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.label {
  font-size: 12px;
  color: var(--yp-color-text-secondary, #666);
}
.num {
  font-size: 28px;
  font-weight: 600;
  color: var(--yp-color-primary, #1677ff);
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Button, NumberAnimation } from 'yp-ui'

const start = ref(false)
const value = ref(56.32)
const refUp = ref<{ start: () => void } | null>(null)
</script>

<template>
  <div class="demo">
    <div class="actions">
      <yp-button size="small" type="primary" @click="start = true">
        Start
      </yp-button>
      <yp-button size="small" @click="value = 98.12">Update value</yp-button>
      <yp-button size="small" @click="refUp?.start">refs.start</yp-button>
    </div>
    <div class="label">Statistic animation</div>
    <yp-number-animation
      ref="refUp"
      class="num"
      :value="value"
      :animation="{ valueFrom: 0, duration: 2000 }"
      :animation-start="start"
      :decimal-places="2"
      suffix="%"
    />
  </div>
</template>

<style scoped>
.demo {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.label {
  font-size: 12px;
  color: var(--yp-color-text-secondary, #666);
}
.num {
  font-size: 28px;
  font-weight: 600;
  color: var(--yp-color-primary, #1677ff);
}
</style>`,
  react: `import { useState } from 'react'
import { Button, NumberAnimation } from 'yp-react'

export function Demo() {
  const [start, setStart] = useState(false)
const [value, setValue] = useState(56.32)
const refUp = ref<{ start: () => void } | null>(null)
  return (
    <>
      <div className="demo">
          <div className="actions">
            <Button size="small" type="primary" onClick={() => { start = true }}>
              Start
            </Button>
            <Button size="small" onClick={() => { value = 98.12 }}>Update value</Button>
            <Button size="small" onClick={() => { refUp?.start }}>refs.start</Button>
          </div>
          <div className="label">Statistic animation</div>
          <NumberAnimation
            ref="refUp"
            className="num"
            value={value}
            animation={{ valueFrom: 0, duration: 2000 }}
            animationStart={start}
            decimalPlaces={2}
            suffix="%" />
        </div>
    </>
  )
}`,
};
