import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { FloatButton } from 'yp-plus'
</script>

<template>
  <div class="demo-fab">
    <YpFloatButton position="absolute" :right="24" :bottom="24" type="default"
      >?</YpFloatButton
    >
    <YpFloatButton position="absolute" :right="80" :bottom="24" type="primary"
      >+</YpFloatButton
    >
  </div>
</template>

<style scoped>
.demo-fab {
  position: relative;
  height: 160px;
  border: 1px dashed var(--yp-color-border, #d9d9d9);
  border-radius: 6px;
  background: var(--yp-color-fill-quaternary, #fafafa);
}
</style>`,
  vue2: `<script>
import { FloatButton } from 'yp-ui'
</script>

<template>
  <div class="demo-fab">
    <yp-float-button position="absolute" :right="24" :bottom="24" type="default"
      >?</yp-float-button
    >
    <yp-float-button position="absolute" :right="80" :bottom="24" type="primary"
      >+</yp-float-button
    >
  </div>
</template>

<style scoped>
.demo-fab {
  position: relative;
  height: 160px;
  border: 1px dashed var(--yp-color-border, #d9d9d9);
  border-radius: 6px;
  background: var(--yp-color-fill-quaternary, #fafafa);
}
</style>`,
  react: `import { FloatButton } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-fab">
          <FloatButton position="absolute" right={24} bottom={24} type="default"
            >?</FloatButton
          >
          <FloatButton position="absolute" right={80} bottom={24} type="primary"
            >+</FloatButton
          >
        </div>
    </>
  )
}`,
};
export const shapeCodes: DemoCodes = {
  vue3: `<script setup>
import { FloatButton } from 'yp-plus'
</script>

<template>
  <div class="demo-fab">
    <YpFloatButton
      position="absolute"
      :right="24"
      :bottom="24"
      type="primary"
      shape="circle"
      >客</YpFloatButton
    >
    <YpFloatButton
      position="absolute"
      :right="88"
      :bottom="24"
      type="primary"
      shape="square"
      description="HELP"
    >
      文
    </YpFloatButton>
  </div>
</template>

<style scoped>
.demo-fab {
  position: relative;
  height: 160px;
  border: 1px dashed var(--yp-color-border, #d9d9d9);
  border-radius: 6px;
  background: var(--yp-color-fill-quaternary, #fafafa);
}
</style>`,
  vue2: `<script>
import { FloatButton } from 'yp-ui'
</script>

<template>
  <div class="demo-fab">
    <yp-float-button
      position="absolute"
      :right="24"
      :bottom="24"
      type="primary"
      shape="circle"
      >客</yp-float-button
    >
    <yp-float-button
      position="absolute"
      :right="88"
      :bottom="24"
      type="primary"
      shape="square"
      description="HELP"
    >
      文
    </yp-float-button>
  </div>
</template>

<style scoped>
.demo-fab {
  position: relative;
  height: 160px;
  border: 1px dashed var(--yp-color-border, #d9d9d9);
  border-radius: 6px;
  background: var(--yp-color-fill-quaternary, #fafafa);
}
</style>`,
  react: `import { FloatButton } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-fab">
          <FloatButton
            position="absolute"
            right={24}
            bottom={24}
            type="primary"
            shape="circle"
            >客</FloatButton
          >
          <FloatButton
            position="absolute"
            right={88}
            bottom={24}
            type="primary"
            shape="square"
            description="HELP"
          >
            文
          </FloatButton>
        </div>
    </>
  )
}`,
};
export const badgeCodes: DemoCodes = {
  vue3: `<script setup>
import { FloatButton } from 'yp-plus'
</script>

<template>
  <div class="demo-fab">
    <YpFloatButton
      position="absolute"
      :right="24"
      :bottom="24"
      type="primary"
      :badge="5"
      >消</YpFloatButton
    >
    <YpFloatButton
      position="absolute"
      :right="88"
      :bottom="24"
      type="default"
      :badge="true"
      >点</YpFloatButton
    >
  </div>
</template>

<style scoped>
.demo-fab {
  position: relative;
  height: 160px;
  border: 1px dashed var(--yp-color-border, #d9d9d9);
  border-radius: 6px;
  background: var(--yp-color-fill-quaternary, #fafafa);
}
</style>`,
  vue2: `<script>
import { FloatButton } from 'yp-ui'
</script>

<template>
  <div class="demo-fab">
    <yp-float-button
      position="absolute"
      :right="24"
      :bottom="24"
      type="primary"
      :badge="5"
      >消</yp-float-button
    >
    <yp-float-button
      position="absolute"
      :right="88"
      :bottom="24"
      type="default"
      :badge="true"
      >点</yp-float-button
    >
  </div>
</template>

<style scoped>
.demo-fab {
  position: relative;
  height: 160px;
  border: 1px dashed var(--yp-color-border, #d9d9d9);
  border-radius: 6px;
  background: var(--yp-color-fill-quaternary, #fafafa);
}
</style>`,
  react: `import { FloatButton } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-fab">
          <FloatButton
            position="absolute"
            right={24}
            bottom={24}
            type="primary"
            badge={5}
            >消</FloatButton
          >
          <FloatButton
            position="absolute"
            right={88}
            bottom={24}
            type="default"
            badge={true}
            >点</FloatButton
          >
        </div>
    </>
  )
}`,
};
export const dragCodes: DemoCodes = {
  vue3: `<script setup>
import { ref, computed } from 'vue'
import { FloatButton, Select } from 'yp-plus'

import type { FloatButtonMagnet } from 'yp-shared'
const magnetKey = ref('x')
const gap = ref(16)
const magnetOptions = [ { label: '关闭', value: 'off' }, { label: '左右（默认）', value: 'x' }, { label: '上下', value: 'y' }, { label: '四边', value: 'xy' },
]
const magnet = computed(() => magnetKey.value === 'off' ? false :
magnetKey.value,
)
</script>

<template>
  <div class="demo-fab-drag">
    <div class="toolbar">
      <label>
        贴边方向
        <YpSelect
          v-model="magnetKey"
          :options="magnetOptions"
          size="small"
          style="width: 140px"
        />
      </label>
      <label>
        贴边距离
        <input v-model.number="gap" type="number" min="0" max="48" step="4" />
        px
      </label>
      <span class="hint">拖拽按钮，松手后按配置吸附；不会拖出虚线区域</span>
    </div>
    <div class="stage">
      <YpFloatButton
        position="absolute"
        :right="24"
        :bottom="24"
        type="primary"
        draggable
        :magnet="magnet"
        :magnet-distance="gap"
        :bounds="8"
      >
        拖
      </YpFloatButton>
    </div>
  </div>
</template>

<style scoped>
.demo-fab-drag {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 16px;
  align-items: center;
  font-size: 13px;
  color: var(--yp-color-text-secondary, #666);
}
.toolbar label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.toolbar input[type="number"] {
  width: 64px;
  padding: 2px 6px;
  border: 1px solid var(--yp-color-border, #d9d9d9);
  border-radius: 4px;
}
.hint {
  opacity: 0.85;
}
.stage {
  position: relative;
  height: 240px;
  overflow: hidden;
  border: 1px dashed var(--yp-color-border, #d9d9d9);
  border-radius: 6px;
  background: var(--yp-color-fill-quaternary, #fafafa);
}
</style>`,
  vue2: `<script>
import { ref, computed } from 'vue'
import { FloatButton, Select } from 'yp-ui'

import type { FloatButtonMagnet } from 'yp-shared'
const magnetKey = ref('x')
const gap = ref(16)
const magnetOptions = [ { label: '关闭', value: 'off' }, { label: '左右（默认）', value: 'x' }, { label: '上下', value: 'y' }, { label: '四边', value: 'xy' },
]
const magnet = computed(() => magnetKey.value === 'off' ? false :
magnetKey.value,
)
</script>

<template>
  <div class="demo-fab-drag">
    <div class="toolbar">
      <label>
        贴边方向
        <yp-select
          v-model="magnetKey"
          :options="magnetOptions"
          size="small"
          style="width: 140px"
        />
      </label>
      <label>
        贴边距离
        <input v-model.number="gap" type="number" min="0" max="48" step="4" />
        px
      </label>
      <span class="hint">拖拽按钮，松手后按配置吸附；不会拖出虚线区域</span>
    </div>
    <div class="stage">
      <yp-float-button
        position="absolute"
        :right="24"
        :bottom="24"
        type="primary"
        draggable
        :magnet="magnet"
        :magnet-distance="gap"
        :bounds="8"
      >
        拖
      </yp-float-button>
    </div>
  </div>
</template>

<style scoped>
.demo-fab-drag {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 16px;
  align-items: center;
  font-size: 13px;
  color: var(--yp-color-text-secondary, #666);
}
.toolbar label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.toolbar input[type="number"] {
  width: 64px;
  padding: 2px 6px;
  border: 1px solid var(--yp-color-border, #d9d9d9);
  border-radius: 4px;
}
.hint {
  opacity: 0.85;
}
.stage {
  position: relative;
  height: 240px;
  overflow: hidden;
  border: 1px dashed var(--yp-color-border, #d9d9d9);
  border-radius: 6px;
  background: var(--yp-color-fill-quaternary, #fafafa);
}
</style>`,
  react: `import { useState } from 'react'
import { FloatButton, Select } from 'yp-react'

export function Demo() {
  const [magnetKey, setMagnetKey] = useState('x')
const [gap, setGap] = useState(16)
const magnetOptions = [ { label: '关闭', value: 'off' }, { label: '左右（默认）', value: 'x' }, { label: '上下', value: 'y' }, { label: '四边', value: 'xy' },
  ]
const magnet = computed(() => magnetKey.value === 'off' ? false :
magnetKey.value,
  )
  return (
    <>
      <div className="demo-fab-drag">
          <div className="toolbar">
            <label>
              贴边方向
              <Select
                value={magnetKey} onChange={setmagnetKey}
                options={magnetOptions}
                size="small"
                style={{ width: 140 }} />
            </label>
            <label>
              贴边距离
              <input v-model.number="gap" type="number" min="0" max="48" step="4" />
              px
            </label>
            <span className="hint">拖拽按钮，松手后按配置吸附；不会拖出虚线区域</span>
          </div>
          <div className="stage">
            <FloatButton
              position="absolute"
              right={24}
              bottom={24}
              type="primary"
              draggable
              magnet={magnet}
              magnetDistance={gap}
              bounds={8}
            >
              拖
            </FloatButton>
          </div>
        </div>
    </>
  )
}`,
};
export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { FloatButton, FloatButtonGroup } from 'yp-plus'

const open = ref(false);
</script>

<template>
  <div class="demo-fab">
    <YpFloatButtonGroup
      position="absolute"
      :right="24"
      :bottom="24"
      trigger="click"
      placement="top"
      type="primary"
      v-model:open="open"
    >
      <YpFloatButton>写</YpFloatButton> <YpFloatButton>读</YpFloatButton>
      <YpFloatButton :badge="3">信</YpFloatButton>
    </YpFloatButtonGroup>
    <YpFloatButtonGroup
      position="absolute"
      :right="96"
      :bottom="24"
      shape="square"
    >
      <YpFloatButton>A</YpFloatButton>
      <YpFloatButton type="primary">B</YpFloatButton>
    </YpFloatButtonGroup>
  </div>
</template>

<style scoped>
.demo-fab {
  position: relative;
  height: 220px;
  border: 1px dashed var(--yp-color-border, #d9d9d9);
  border-radius: 6px;
  background: var(--yp-color-fill-quaternary, #fafafa);
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { FloatButton, FloatButtonGroup } from 'yp-ui'

const open = ref(false);
</script>

<template>
  <div class="demo-fab">
    <yp-float-button-group
      position="absolute"
      :right="24"
      :bottom="24"
      trigger="click"
      placement="top"
      type="primary"
      v-model:open="open"
    >
      <yp-float-button>写</yp-float-button> <yp-float-button>读</yp-float-button>
      <yp-float-button :badge="3">信</yp-float-button>
    </yp-float-button-group>
    <yp-float-button-group
      position="absolute"
      :right="96"
      :bottom="24"
      shape="square"
    >
      <yp-float-button>A</yp-float-button>
      <yp-float-button type="primary">B</yp-float-button>
    </yp-float-button-group>
  </div>
</template>

<style scoped>
.demo-fab {
  position: relative;
  height: 220px;
  border: 1px dashed var(--yp-color-border, #d9d9d9);
  border-radius: 6px;
  background: var(--yp-color-fill-quaternary, #fafafa);
}
</style>`,
  react: `import { useState } from 'react'
import { FloatButton, FloatButtonGroup } from 'yp-react'

export function Demo() {
  const [open, setOpen] = useState(false)
  ;
  return (
    <>
      <div className="demo-fab">
          <FloatButtonGroup
            position="absolute"
            right={24}
            bottom={24}
            trigger="click"
            placement="top"
            type="primary"
            open={open} onOpenChange={setOpen}
          >
            <FloatButton>写</FloatButton> <FloatButton>读</FloatButton>
            <FloatButton badge={3}>信</FloatButton>
          </FloatButtonGroup>
          <FloatButtonGroup
            position="absolute"
            right={96}
            bottom={24}
            shape="square"
          >
            <FloatButton>A</FloatButton>
            <FloatButton type="primary">B</FloatButton>
          </FloatButtonGroup>
        </div>
    </>
  )
}`,
};
