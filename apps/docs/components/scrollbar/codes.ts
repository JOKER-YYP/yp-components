import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { Scrollbar } from 'yp-plus'
</script>

<template>
  <YpScrollbar height="200px">
    <p v-for="i in 20" :key="i" class="sb-item">滚动内容 {{ i }}</p>
  </YpScrollbar>
</template>

<style scoped>
.sb-item {
  margin: 8px 12px;
  padding: 10px 12px;
  border-radius: 6px;
  background: color-mix(
    in srgb,
    var(--yp-color-primary, #1677ff) 10%,
    transparent
  );
  color: var(--yp-color-primary, #1677ff);
}
</style>`,
  vue2: `<script>
import { Scrollbar } from 'yp-ui'
</script>

<template>
  <yp-scrollbar height="200px">
    <p v-for="i in 20" :key="i" class="sb-item">滚动内容 {{ i }}</p>
  </yp-scrollbar>
</template>

<style scoped>
.sb-item {
  margin: 8px 12px;
  padding: 10px 12px;
  border-radius: 6px;
  background: color-mix(
    in srgb,
    var(--yp-color-primary, #1677ff) 10%,
    transparent
  );
  color: var(--yp-color-primary, #1677ff);
}
</style>`,
  react: `import { Scrollbar } from 'yp-react'

export function Demo() {
  return (
    <>
      <Scrollbar height="200px">
          <p :key="i" className="sb-item">滚动内容 {{ i }}</p>
        </Scrollbar>
    </>
  )
}`,
};
export const horizontalCodes: DemoCodes = {
  vue3: `<script setup>
import { Scrollbar } from 'yp-plus'
</script>

<template>
  <YpScrollbar>
    <div class="sb-row">
      <p v-for="i in 24" :key="i" class="sb-chip">项 {{ i }}</p>
    </div>
  </YpScrollbar>
</template>

<style scoped>
.sb-row {
  display: flex;
  width: max-content;
  padding: 8px 0;
}
.sb-chip {
  flex-shrink: 0;
  width: 96px;
  margin: 0 8px;
  padding: 12px 0;
  text-align: center;
  border-radius: 6px;
  background: color-mix(
    in srgb,
    var(--yp-color-error, #ff4d4f) 12%,
    transparent
  );
  color: var(--yp-color-error, #ff4d4f);
}
</style>`,
  vue2: `<script>
import { Scrollbar } from 'yp-ui'
</script>

<template>
  <yp-scrollbar>
    <div class="sb-row">
      <p v-for="i in 24" :key="i" class="sb-chip">项 {{ i }}</p>
    </div>
  </yp-scrollbar>
</template>

<style scoped>
.sb-row {
  display: flex;
  width: max-content;
  padding: 8px 0;
}
.sb-chip {
  flex-shrink: 0;
  width: 96px;
  margin: 0 8px;
  padding: 12px 0;
  text-align: center;
  border-radius: 6px;
  background: color-mix(
    in srgb,
    var(--yp-color-error, #ff4d4f) 12%,
    transparent
  );
  color: var(--yp-color-error, #ff4d4f);
}
</style>`,
  react: `import { Scrollbar } from 'yp-react'

export function Demo() {
  return (
    <>
      <Scrollbar>
          <div className="sb-row">
            <p :key="i" className="sb-chip">项 {{ i }}</p>
          </div>
        </Scrollbar>
    </>
  )
}`,
};
export const maxHeightCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Button, Scrollbar } from 'yp-plus'

const count = ref(4);
</script>

<template>
  <div class="sb-max">
    <div class="sb-max__actions">
      <YpButton size="small" @click="count++">添加</YpButton>
      <YpButton size="small" @click="count = Math.max(0, count - 1)"
        >删除</YpButton
      >
    </div>
    <YpScrollbar max-height="180px">
      <p v-for="i in count" :key="i" class="sb-item">条目 {{ i }}</p>
    </YpScrollbar>
  </div>
</template>

<style scoped>
.sb-max {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.sb-max__actions {
  display: flex;
  gap: 8px;
}
.sb-item {
  margin: 8px 12px;
  padding: 10px 12px;
  border-radius: 6px;
  background: color-mix(
    in srgb,
    var(--yp-color-primary, #1677ff) 10%,
    transparent
  );
  color: var(--yp-color-primary, #1677ff);
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Button, Scrollbar } from 'yp-ui'

const count = ref(4);
</script>

<template>
  <div class="sb-max">
    <div class="sb-max__actions">
      <yp-button size="small" @click="count++">添加</yp-button>
      <yp-button size="small" @click="count = Math.max(0, count - 1)"
        >删除</yp-button
      >
    </div>
    <yp-scrollbar max-height="180px">
      <p v-for="i in count" :key="i" class="sb-item">条目 {{ i }}</p>
    </yp-scrollbar>
  </div>
</template>

<style scoped>
.sb-max {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.sb-max__actions {
  display: flex;
  gap: 8px;
}
.sb-item {
  margin: 8px 12px;
  padding: 10px 12px;
  border-radius: 6px;
  background: color-mix(
    in srgb,
    var(--yp-color-primary, #1677ff) 10%,
    transparent
  );
  color: var(--yp-color-primary, #1677ff);
}
</style>`,
  react: `import { useState } from 'react'
import { Button, Scrollbar } from 'yp-react'

export function Demo() {
  const [count, setCount] = useState(4)
  ;
  return (
    <>
      <div className="sb-max">
          <div className="sb-max__actions">
            <Button size="small" onClick={() => { count++ }}>添加</Button>
            <Button size="small" onClick={() => { count = Math.max(0, count - 1) }}
              >删除</Button
            >
          </div>
          <Scrollbar maxHeight="180px">
            <p :key="i" className="sb-item">条目 {{ i }}</p>
          </Scrollbar>
        </div>
    </>
  )
}`,
};
export const triggerCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Scrollbar, Select } from 'yp-plus'

import type { ScrollbarTrigger } from 'yp-shared'
const mode = ref('hover')
const options = [ { label: 'hover', value: 'hover' }, { label: 'always', value: 'always' }, { label: 'hide', value: 'hide' },
]
</script>

<template>
  <div class="sb-trigger">
    <label>
      显示时机
      <YpSelect
        v-model="mode"
        :options="options"
        size="small"
        style="width: 120px"
      />
    </label>
    <YpScrollbar height="160px" :trigger="mode">
      <p v-for="i in 16" :key="i" class="sb-item">行 {{ i }}</p>
    </YpScrollbar>
  </div>
</template>

<style scoped>
.sb-trigger {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.sb-trigger label {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: var(--yp-color-text-secondary, #666);
}
.sb-item {
  margin: 8px 12px;
  padding: 10px 12px;
  border-radius: 6px;
  background: color-mix(
    in srgb,
    var(--yp-color-primary, #1677ff) 10%,
    transparent
  );
  color: var(--yp-color-primary, #1677ff);
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Scrollbar, Select } from 'yp-ui'

import type { ScrollbarTrigger } from 'yp-shared'
const mode = ref('hover')
const options = [ { label: 'hover', value: 'hover' }, { label: 'always', value: 'always' }, { label: 'hide', value: 'hide' },
]
</script>

<template>
  <div class="sb-trigger">
    <label>
      显示时机
      <yp-select
        v-model="mode"
        :options="options"
        size="small"
        style="width: 120px"
      />
    </label>
    <yp-scrollbar height="160px" :trigger="mode">
      <p v-for="i in 16" :key="i" class="sb-item">行 {{ i }}</p>
    </yp-scrollbar>
  </div>
</template>

<style scoped>
.sb-trigger {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.sb-trigger label {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: var(--yp-color-text-secondary, #666);
}
.sb-item {
  margin: 8px 12px;
  padding: 10px 12px;
  border-radius: 6px;
  background: color-mix(
    in srgb,
    var(--yp-color-primary, #1677ff) 10%,
    transparent
  );
  color: var(--yp-color-primary, #1677ff);
}
</style>`,
  react: `import { useState } from 'react'
import { Scrollbar, Select } from 'yp-react'

export function Demo() {
  const [mode, setMode] = useState('hover')
const options = [ { label: 'hover', value: 'hover' }, { label: 'always', value: 'always' }, { label: 'hide', value: 'hide' },
  ]
  return (
    <>
      <div className="sb-trigger">
          <label>
            显示时机
            <Select
              value={mode} onChange={setmode}
              options={options}
              size="small"
              style={{ width: 120 }} />
          </label>
          <Scrollbar height="160px" trigger={mode}>
            <p :key="i" className="sb-item">行 {{ i }}</p>
          </Scrollbar>
        </div>
    </>
  )
}`,
};
export const manualCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Button, Scrollbar } from 'yp-plus'

const barRef = ref<{ setScrollTop: (n: number, behavior?: ScrollBehavior) => void; scrollTo: (options: ScrollToOptions) => void
} | null>(null)
const top = ref(0)
function onScroll(payload: { scrollTop: number }) { top.value = Math.round(payload.scrollTop)
}
function jump(n: number) { barRef.value?.scrollTo({ top: n, behavior: 'smooth' })
}
</script>

<template>
  <div class="sb-manual">
    <div class="sb-manual__actions">
      <YpButton size="small" @click="jump(0)">顶部</YpButton>
      <YpButton size="small" @click="jump(120)">滚动到 120</YpButton>
      <YpButton size="small" @click="jump(400)">滚动到 400</YpButton>
      <span class="hint">scrollTop: {{ top }}</span>
    </div>
    <YpScrollbar ref="barRef" height="180px" always @scroll="onScroll">
      <p v-for="i in 24" :key="i" class="sb-item">行 {{ i }}</p>
    </YpScrollbar>
  </div>
</template>

<style scoped>
.sb-manual {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.sb-manual__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}
.hint {
  font-size: 13px;
  color: var(--yp-color-text-secondary, #666);
}
.sb-item {
  margin: 8px 12px;
  padding: 10px 12px;
  border-radius: 6px;
  background: color-mix(
    in srgb,
    var(--yp-color-primary, #1677ff) 10%,
    transparent
  );
  color: var(--yp-color-primary, #1677ff);
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Button, Scrollbar } from 'yp-ui'

const barRef = ref<{ setScrollTop: (n: number, behavior?: ScrollBehavior) => void; scrollTo: (options: ScrollToOptions) => void
} | null>(null)
const top = ref(0)
function onScroll(payload: { scrollTop: number }) { top.value = Math.round(payload.scrollTop)
}
function jump(n: number) { barRef.value?.scrollTo({ top: n, behavior: 'smooth' })
}
</script>

<template>
  <div class="sb-manual">
    <div class="sb-manual__actions">
      <yp-button size="small" @click="jump(0)">顶部</yp-button>
      <yp-button size="small" @click="jump(120)">滚动到 120</yp-button>
      <yp-button size="small" @click="jump(400)">滚动到 400</yp-button>
      <span class="hint">scrollTop: {{ top }}</span>
    </div>
    <yp-scrollbar ref="barRef" height="180px" always @scroll="onScroll">
      <p v-for="i in 24" :key="i" class="sb-item">行 {{ i }}</p>
    </yp-scrollbar>
  </div>
</template>

<style scoped>
.sb-manual {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.sb-manual__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}
.hint {
  font-size: 13px;
  color: var(--yp-color-text-secondary, #666);
}
.sb-item {
  margin: 8px 12px;
  padding: 10px 12px;
  border-radius: 6px;
  background: color-mix(
    in srgb,
    var(--yp-color-primary, #1677ff) 10%,
    transparent
  );
  color: var(--yp-color-primary, #1677ff);
}
</style>`,
  react: `import { useState } from 'react'
import { Button, Scrollbar } from 'yp-react'

export function Demo() {
  const [top, setTop] = useState(0)
const barRef = ref<{ setScrollTop: (n: number, behavior?: ScrollBehavior) => void; scrollTo: (options: ScrollToOptions) => void
  } | null>(null)
function onScroll(payload: { scrollTop: number }) { top.value = Math.round(payload.scrollTop)
  }
function jump(n: number) { barRef.value?.scrollTo({ top: n, behavior: 'smooth' })
  }
return (
    <>
      <div className="sb-manual">
          <div className="sb-manual__actions">
            <Button size="small" onClick={() => { jump(0) }}>顶部</Button>
            <Button size="small" onClick={() => { jump(120) }}>滚动到 120</Button>
            <Button size="small" onClick={() => { jump(400) }}>滚动到 400</Button>
            <span className="hint">scrollTop: {{ top }}</span>
          </div>
          <Scrollbar ref="barRef" height="180px" always onScroll={onScroll}>
            <p :key="i" className="sb-item">行 {{ i }}</p>
          </Scrollbar>
        </div>
    </>
  )
}`,
};
