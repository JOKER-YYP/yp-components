import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Button, Drawer } from 'yp-plus'

const open = ref(false)
function onConfirm() { open.value = false
}
</script>

<template>
  <div class="demo-row">
    <YpButton theme="primary" @click="open = true">打开抽屉</YpButton>
    <YpDrawer
      v-model="open"
      title="抽屉标题"
      :footer="true"
      :closable="true"
      @ok="onConfirm"
      @cancel="open = false"
    >
      <p>抽屉的内容。可承载展示性信息，在页面空间有限时增大扩展性。</p>
    </YpDrawer>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Button, Drawer } from 'yp-ui'

const open = ref(false)
function onConfirm() { open.value = false
}
</script>

<template>
  <div class="demo-row">
    <yp-button theme="primary" @click="open = true">打开抽屉</yp-button>
    <yp-drawer
      v-model="open"
      title="抽屉标题"
      :footer="true"
      :closable="true"
      @ok="onConfirm"
      @cancel="open = false"
    >
      <p>抽屉的内容。可承载展示性信息，在页面空间有限时增大扩展性。</p>
    </yp-drawer>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>`,
  react: `import { useState } from 'react'
import { Button, Drawer } from 'yp-react'

export function Demo() {
  const [open, setOpen] = useState(false)
function onConfirm() { open.value = false
  }
return (
    <>
      <div className="demo-row">
          <Button theme="primary" onClick={() => { open = true }}>打开抽屉</Button>
          <Drawer
            value={open} onChange={setopen}
            title="抽屉标题"
            footer={true}
            closable={true}
            onOk={onConfirm}
            onCancel={() => { open = false }}
          >
            <p>抽屉的内容。可承载展示性信息，在页面空间有限时增大扩展性。</p>
          </Drawer>
        </div>
    </>
  )
}`,
};
export const operationCodes: DemoCodes = {
  vue3: `<script setup>
import { ref, reactive } from 'vue'
import { Button, Drawer, Input } from 'yp-plus'

const open = ref(false)
const form = reactive({ a: '', b: '', c: '' })
function onOk() { open.value = false }
</script>

<template>
  <div class="demo-row">
    <YpButton @click="open = true">打开可操作抽屉</YpButton>
    <YpDrawer
      v-model="open"
      title="编辑信息"
      :footer="true"
      size="medium"
      @ok="onOk"
      @cancel="open = false"
    >
      <div class="field">
        <span class="label">标签 A</span>
        <YpInput v-model="form.a" placeholder="请输入" block />
      </div>
      <div class="field">
        <span class="label">标签 B</span>
        <YpInput v-model="form.b" placeholder="请输入" block />
      </div>
      <div class="field">
        <span class="label">标签 C</span>
        <YpInput v-model="form.c" placeholder="请输入" block />
      </div>
    </YpDrawer>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
.field {
  margin-bottom: 20px;
}
.field:last-child {
  margin-bottom: 0;
}
.label {
  display: block;
  margin-bottom: 8px;
  color: var(--yp-color-text-secondary, #666);
  font-size: 13px;
}
</style>`,
  vue2: `<script>
import { ref, reactive } from 'vue'
import { Button, Drawer, Input } from 'yp-ui'

const open = ref(false)
const form = reactive({ a: '', b: '', c: '' })
function onOk() { open.value = false }
</script>

<template>
  <div class="demo-row">
    <yp-button @click="open = true">打开可操作抽屉</yp-button>
    <yp-drawer
      v-model="open"
      title="编辑信息"
      :footer="true"
      size="medium"
      @ok="onOk"
      @cancel="open = false"
    >
      <div class="field">
        <span class="label">标签 A</span>
        <yp-input v-model="form.a" placeholder="请输入" block />
      </div>
      <div class="field">
        <span class="label">标签 B</span>
        <yp-input v-model="form.b" placeholder="请输入" block />
      </div>
      <div class="field">
        <span class="label">标签 C</span>
        <yp-input v-model="form.c" placeholder="请输入" block />
      </div>
    </yp-drawer>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
.field {
  margin-bottom: 20px;
}
.field:last-child {
  margin-bottom: 0;
}
.label {
  display: block;
  margin-bottom: 8px;
  color: var(--yp-color-text-secondary, #666);
  font-size: 13px;
}
</style>`,
  react: `import { useState } from 'react'
import { Button, Drawer, Input } from 'yp-react'

export function Demo() {
  const [open, setOpen] = useState(false)
const form = reactive({ a: '', b: '', c: '' })
function onOk() { open.value = false }
return (
    <>
      <div className="demo-row">
          <Button onClick={() => { open = true }}>打开可操作抽屉</Button>
          <Drawer
            value={open} onChange={setopen}
            title="编辑信息"
            footer={true}
            size="medium"
            onOk={onOk}
            onCancel={() => { open = false }}
          >
            <div className="field">
              <span className="label">标签 A</span>
              <Input vModel="form.a" placeholder="请输入" block />
            </div>
            <div className="field">
              <span className="label">标签 B</span>
              <Input vModel="form.b" placeholder="请输入" block />
            </div>
            <div className="field">
              <span className="label">标签 C</span>
              <Input vModel="form.c" placeholder="请输入" block />
            </div>
          </Drawer>
        </div>
    </>
  )
}`,
};
export const noMaskCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Button, Drawer } from 'yp-plus'

const open = ref(false)
</script>

<template>
  <div class="demo-row">
    <YpButton @click="open = true">打开无蒙层抽屉</YpButton>
    <YpDrawer
      v-model="open"
      title="抽屉标题"
      :mask="false"
      :show-overlay="false"
      :lock-scroll="false"
      :footer="true"
      @ok="open = false"
      @cancel="open = false"
    >
      <p>
        通过 <code>mask</code> / <code>showOverlay</code> 控制是否显示蒙层。
      </p>
    </YpDrawer>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>`,
  vue2: `<script>
import { Button, Drawer } from 'yp-ui'

export default {
  data() {
    return {
    open: false,
    }
  },
}
</script>

<template>
  <div class="demo-row">
    <yp-button @click="open = true">打开无蒙层抽屉</yp-button>
    <yp-drawer
      v-model="open"
      title="抽屉标题"
      :mask="false"
      :show-overlay="false"
      :lock-scroll="false"
      :footer="true"
      @ok="open = false"
      @cancel="open = false"
    >
      <p>
        通过 <code>mask</code> / <code>showOverlay</code> 控制是否显示蒙层。
      </p>
    </yp-drawer>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>`,
  react: `import { useState } from 'react'
import { Button, Drawer } from 'yp-react'

export function Demo() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <div className="demo-row">
          <Button onClick={() => { open = true }}>打开无蒙层抽屉</Button>
          <Drawer
            value={open} onChange={setopen}
            title="抽屉标题"
            mask={false}
            showOverlay={false}
            lockScroll={false}
            footer={true}
            onOk={() => { open = false }}
            onCancel={() => { open = false }}
          >
            <p>
              通过 <code>mask</code> / <code>showOverlay</code> 控制是否显示蒙层。
            </p>
          </Drawer>
        </div>
    </>
  )
}`,
};
export const placementCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Button, Drawer, RadioButton, RadioGroup } from 'yp-plus'

import type { DrawerPlacement } from 'yp-shared'
const open = ref(false)
const placement = ref('right')
</script>

<template>
  <div class="demo-col">
    <YpRadioGroup v-model="placement" option-type="button" size="sm">
      <YpRadioButton value="left">左侧</YpRadioButton>
      <YpRadioButton value="right">右侧</YpRadioButton>
      <YpRadioButton value="top">上方</YpRadioButton>
      <YpRadioButton value="bottom">下方</YpRadioButton>
    </YpRadioGroup>
    <YpButton @click="open = true">打开抽屉</YpButton>
    <YpDrawer
      v-model="open"
      title="抽屉标题"
      :placement="placement"
      :footer="true"
      @ok="open = false"
      @cancel="open = false"
    >
      <p>当前 placement：{{ placement }}</p>
      <p>也支持 <code>direction</code>（rtl / ltr / ttb / btt）。</p>
    </YpDrawer>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Button, Drawer, RadioButton, RadioGroup } from 'yp-ui'

import type { DrawerPlacement } from 'yp-shared'
const open = ref(false)
const placement = ref('right')
</script>

<template>
  <div class="demo-col">
    <yp-radio-group v-model="placement" option-type="button" size="sm">
      <yp-radio-button value="left">左侧</yp-radio-button>
      <yp-radio-button value="right">右侧</yp-radio-button>
      <yp-radio-button value="top">上方</yp-radio-button>
      <yp-radio-button value="bottom">下方</yp-radio-button>
    </yp-radio-group>
    <yp-button @click="open = true">打开抽屉</yp-button>
    <yp-drawer
      v-model="open"
      title="抽屉标题"
      :placement="placement"
      :footer="true"
      @ok="open = false"
      @cancel="open = false"
    >
      <p>当前 placement：{{ placement }}</p>
      <p>也支持 <code>direction</code>（rtl / ltr / ttb / btt）。</p>
    </yp-drawer>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}
</style>`,
  react: `import { useState } from 'react'
import { Button, Drawer, RadioButton, RadioGroup } from 'yp-react'

export function Demo() {
  const [open, setOpen] = useState(false)
const [placement, setPlacement] = useState('right')
  return (
    <>
      <div className="demo-col">
          <RadioGroup value={placement} onChange={setplacement} optionType="button" size="sm">
            <RadioButton value="left">左侧</RadioButton>
            <RadioButton value="right">右侧</RadioButton>
            <RadioButton value="top">上方</RadioButton>
            <RadioButton value="bottom">下方</RadioButton>
          </RadioGroup>
          <Button onClick={() => { open = true }}>打开抽屉</Button>
          <Drawer
            value={open} onChange={setopen}
            title="抽屉标题"
            placement={placement}
            footer={true}
            onOk={() => { open = false }}
            onCancel={() => { open = false }}
          >
            <p>当前 placement：{{ placement }}</p>
            <p>也支持 <code>direction</code>（rtl / ltr / ttb / btt）。</p>
          </Drawer>
        </div>
    </>
  )
}`,
};
export const sizeCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Button, Drawer, RadioButton, RadioGroup } from 'yp-plus'

const open = ref(false)
const size = ref('small')
</script>

<template>
  <div class="demo-col">
    <YpRadioGroup v-model="size" option-type="button" size="sm">
      <YpRadioButton value="small">小</YpRadioButton>
      <YpRadioButton value="medium">中</YpRadioButton>
      <YpRadioButton value="large">大</YpRadioButton>
      <YpRadioButton value="200">200</YpRadioButton>
      <YpRadioButton value="400px">400px</YpRadioButton>
      <YpRadioButton value="50%">50%</YpRadioButton>
    </YpRadioGroup>
    <YpButton @click="open = true">打开抽屉</YpButton>
    <YpDrawer
      v-model="open"
      title="抽屉标题"
      placement="right"
      :size="size"
      :footer="true"
      @ok="open = false"
      @cancel="open = false"
    >
      <p>当前 size：{{ size }}</p>
    </YpDrawer>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}
</style>`,
  vue2: `<script>
import { Button, Drawer, RadioButton, RadioGroup } from 'yp-ui'

export default {
  data() {
    return {
    open: false)
const size = ref('small',
    }
  },
}
</script>

<template>
  <div class="demo-col">
    <yp-radio-group v-model="size" option-type="button" size="sm">
      <yp-radio-button value="small">小</yp-radio-button>
      <yp-radio-button value="medium">中</yp-radio-button>
      <yp-radio-button value="large">大</yp-radio-button>
      <yp-radio-button value="200">200</yp-radio-button>
      <yp-radio-button value="400px">400px</yp-radio-button>
      <yp-radio-button value="50%">50%</yp-radio-button>
    </yp-radio-group>
    <yp-button @click="open = true">打开抽屉</yp-button>
    <yp-drawer
      v-model="open"
      title="抽屉标题"
      placement="right"
      :size="size"
      :footer="true"
      @ok="open = false"
      @cancel="open = false"
    >
      <p>当前 size：{{ size }}</p>
    </yp-drawer>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}
</style>`,
  react: `import { useState } from 'react'
import { Button, Drawer, RadioButton, RadioGroup } from 'yp-react'

export function Demo() {
  const [open, setOpen] = useState(false)
const [size, setSize] = useState('small')
  return (
    <>
      <div className="demo-col">
          <RadioGroup value={size} onChange={setsize} optionType="button" size="sm">
            <RadioButton value="small">小</RadioButton>
            <RadioButton value="medium">中</RadioButton>
            <RadioButton value="large">大</RadioButton>
            <RadioButton value="200">200</RadioButton>
            <RadioButton value="400px">400px</RadioButton>
            <RadioButton value="50%">50%</RadioButton>
          </RadioGroup>
          <Button onClick={() => { open = true }}>打开抽屉</Button>
          <Drawer
            value={open} onChange={setopen}
            title="抽屉标题"
            placement="right"
            size={size}
            footer={true}
            onOk={() => { open = false }}
            onCancel={() => { open = false }}
          >
            <p>当前 size：{{ size }}</p>
          </Drawer>
        </div>
    </>
  )
}`,
};
export const modeCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Button, Drawer, RadioButton, RadioGroup } from 'yp-plus'

import type { DrawerMode } from 'yp-shared'
const open = ref(false)
const mode = ref('push')
</script>

<template>
  <div class="demo-col">
    <div class="demo-line">
      <span>抽屉弹出模式：</span>
      <YpRadioGroup v-model="mode" option-type="button" size="sm">
        <YpRadioButton value="overlay">overlay</YpRadioButton>
        <YpRadioButton value="push">push</YpRadioButton>
      </YpRadioGroup>
    </div>
    <YpButton @click="open = true">打开抽屉</YpButton>
    <YpDrawer
      v-model="open"
      title="抽屉标题"
      attach="body"
      :mode="mode"
      placement="right"
      :footer="true"
      @ok="open = false"
      @cancel="open = false"
    >
      <p>当前 mode：{{ mode }}；整页 push 需 attach="body"。</p>
    </YpDrawer>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}
.demo-line {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Button, Drawer, RadioButton, RadioGroup } from 'yp-ui'

import type { DrawerMode } from 'yp-shared'
const open = ref(false)
const mode = ref('push')
</script>

<template>
  <div class="demo-col">
    <div class="demo-line">
      <span>抽屉弹出模式：</span>
      <yp-radio-group v-model="mode" option-type="button" size="sm">
        <yp-radio-button value="overlay">overlay</yp-radio-button>
        <yp-radio-button value="push">push</yp-radio-button>
      </yp-radio-group>
    </div>
    <yp-button @click="open = true">打开抽屉</yp-button>
    <yp-drawer
      v-model="open"
      title="抽屉标题"
      attach="body"
      :mode="mode"
      placement="right"
      :footer="true"
      @ok="open = false"
      @cancel="open = false"
    >
      <p>当前 mode：{{ mode }}；整页 push 需 attach="body"。</p>
    </yp-drawer>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}
.demo-line {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}
</style>`,
  react: `import { useState } from 'react'
import { Button, Drawer, RadioButton, RadioGroup } from 'yp-react'

export function Demo() {
  const [open, setOpen] = useState(false)
const [mode, setMode] = useState('push')
  return (
    <>
      <div className="demo-col">
          <div className="demo-line">
            <span>抽屉弹出模式：</span>
            <RadioGroup value={mode} onChange={setmode} optionType="button" size="sm">
              <RadioButton value="overlay">overlay</RadioButton>
              <RadioButton value="push">push</RadioButton>
            </RadioGroup>
          </div>
          <Button onClick={() => { open = true }}>打开抽屉</Button>
          <Drawer
            value={open} onChange={setopen}
            title="抽屉标题"
            attach="body"
            mode={mode}
            placement="right"
            footer={true}
            onOk={() => { open = false }}
            onCancel={() => { open = false }}
          >
            <p>当前 mode：{{ mode }}；整页 push 需 attach="body"。</p>
          </Drawer>
        </div>
    </>
  )
}`,
};
export const attachedCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Button, Drawer, RadioButton, RadioGroup } from 'yp-plus'

import type { DrawerMode, DrawerPlacement } from 'yp-shared'
const open = ref(false)
const placement = ref('right')
const mode = ref('overlay')
</script>

<template>
  <div class="yp-drawer-demo-box">
    <div class="yp-drawer-demo-inner">
      <YpDrawer
        v-model="open"
        title="抽屉标题"
        attach=".yp-drawer-demo-inner"
        show-in-attached-element
        :placement="placement"
        :mode="mode"
        :footer="true"
        @ok="open = false"
        @cancel="open = false"
      >
        <p>在当前父容器内展示（showInAttachedElement）。</p>
      </YpDrawer>
      <div class="demo-line">
        <span>抽屉弹出方向：</span>
        <YpRadioGroup v-model="placement" option-type="button" size="sm">
          <YpRadioButton value="left">左侧</YpRadioButton>
          <YpRadioButton value="right">右侧</YpRadioButton>
          <YpRadioButton value="top">上方</YpRadioButton>
          <YpRadioButton value="bottom">下方</YpRadioButton>
        </YpRadioGroup>
      </div>
      <div class="demo-line">
        <span>抽屉弹出模式：</span>
        <YpRadioGroup v-model="mode" option-type="button" size="sm">
          <YpRadioButton value="overlay">overlay</YpRadioButton>
          <YpRadioButton value="push">push</YpRadioButton>
        </YpRadioGroup>
      </div>
      <YpButton @click="open = true">打开抽屉</YpButton>
    </div>
  </div>
</template>

<style scoped>
.yp-drawer-demo-box {
  position: relative;
  height: 360px;
  overflow: hidden;
  border: 1px solid var(--yp-color-border, #ebedf0);
  border-radius: 4px;
}
.yp-drawer-demo-inner {
  position: relative;
  height: 100%;
  padding: 24px;
  box-sizing: border-box;
  transition: margin 300ms cubic-bezier(0.7, 0.3, 0.1, 1);
}
.demo-line {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
  margin-bottom: 12px;
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Button, Drawer, RadioButton, RadioGroup } from 'yp-ui'

import type { DrawerMode, DrawerPlacement } from 'yp-shared'
const open = ref(false)
const placement = ref('right')
const mode = ref('overlay')
</script>

<template>
  <div class="yp-drawer-demo-box">
    <div class="yp-drawer-demo-inner">
      <yp-drawer
        v-model="open"
        title="抽屉标题"
        attach=".yp-drawer-demo-inner"
        show-in-attached-element
        :placement="placement"
        :mode="mode"
        :footer="true"
        @ok="open = false"
        @cancel="open = false"
      >
        <p>在当前父容器内展示（showInAttachedElement）。</p>
      </yp-drawer>
      <div class="demo-line">
        <span>抽屉弹出方向：</span>
        <yp-radio-group v-model="placement" option-type="button" size="sm">
          <yp-radio-button value="left">左侧</yp-radio-button>
          <yp-radio-button value="right">右侧</yp-radio-button>
          <yp-radio-button value="top">上方</yp-radio-button>
          <yp-radio-button value="bottom">下方</yp-radio-button>
        </yp-radio-group>
      </div>
      <div class="demo-line">
        <span>抽屉弹出模式：</span>
        <yp-radio-group v-model="mode" option-type="button" size="sm">
          <yp-radio-button value="overlay">overlay</yp-radio-button>
          <yp-radio-button value="push">push</yp-radio-button>
        </yp-radio-group>
      </div>
      <yp-button @click="open = true">打开抽屉</yp-button>
    </div>
  </div>
</template>

<style scoped>
.yp-drawer-demo-box {
  position: relative;
  height: 360px;
  overflow: hidden;
  border: 1px solid var(--yp-color-border, #ebedf0);
  border-radius: 4px;
}
.yp-drawer-demo-inner {
  position: relative;
  height: 100%;
  padding: 24px;
  box-sizing: border-box;
  transition: margin 300ms cubic-bezier(0.7, 0.3, 0.1, 1);
}
.demo-line {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
  margin-bottom: 12px;
}
</style>`,
  react: `import { useState } from 'react'
import { Button, Drawer, RadioButton, RadioGroup } from 'yp-react'

export function Demo() {
  const [open, setOpen] = useState(false)
const [placement, setPlacement] = useState('right')
const [mode, setMode] = useState('overlay')
  return (
    <>
      <div className="yp-drawer-demo-box">
          <div className="yp-drawer-demo-inner">
            <Drawer
              value={open} onChange={setopen}
              title="抽屉标题"
              attach=".yp-drawer-demo-inner"
              show-in-attached-element
              placement={placement}
              mode={mode}
              footer={true}
              onOk={() => { open = false }}
              onCancel={() => { open = false }}
            >
              <p>在当前父容器内展示（showInAttachedElement）。</p>
            </Drawer>
            <div className="demo-line">
              <span>抽屉弹出方向：</span>
              <RadioGroup value={placement} onChange={setplacement} optionType="button" size="sm">
                <RadioButton value="left">左侧</RadioButton>
                <RadioButton value="right">右侧</RadioButton>
                <RadioButton value="top">上方</RadioButton>
                <RadioButton value="bottom">下方</RadioButton>
              </RadioGroup>
            </div>
            <div className="demo-line">
              <span>抽屉弹出模式：</span>
              <RadioGroup value={mode} onChange={setmode} optionType="button" size="sm">
                <RadioButton value="overlay">overlay</RadioButton>
                <RadioButton value="push">push</RadioButton>
              </RadioGroup>
            </div>
            <Button onClick={() => { open = true }}>打开抽屉</Button>
          </div>
        </div>
    </>
  )
}`,
};
export const customCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Button, Drawer } from 'yp-plus'

const slotOpen = ref(false)
const propOpen = ref(false)
const noHeader = ref(false)
</script>

<template>
  <div class="demo-row">
    <YpButton @click="slotOpen = true">插槽自定义头尾</YpButton>
    <YpButton @click="propOpen = true">默认 footer + 文案</YpButton>
    <YpButton @click="noHeader = true">无头部</YpButton>
    <YpDrawer v-model="slotOpen" :closable="true">
      <template #header> <div>自定义头部</div> </template>
      <p>抽屉的内容</p>
      <template #footer>
        <YpButton @click="slotOpen = false">取消</YpButton>
        <YpButton theme="primary" @click="slotOpen = false">确定</YpButton>
      </template>
    </YpDrawer>
    <YpDrawer
      v-model="propOpen"
      title="抽屉标题"
      :footer="true"
      ok-text="确认"
      cancel-text="取消"
      :closable="true"
      @ok="propOpen = false"
      @cancel="propOpen = false"
    >
      <p>通过 okText / cancelText 自定义按钮文案。</p>
    </YpDrawer>
    <YpDrawer
      v-model="noHeader"
      :with-header="false"
      :footer="true"
      @ok="noHeader = false"
      @cancel="noHeader = false"
    >
      <p>withHeader=false 时不展示头部区域。</p>
    </YpDrawer>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>`,
  vue2: `<script>
import { Button, Drawer } from 'yp-ui'

export default {
  data() {
    return {
    slotOpen: false)
const propOpen = ref(false)
const noHeader = ref(false,
    }
  },
}
</script>

<template>
  <div class="demo-row">
    <yp-button @click="slotOpen = true">插槽自定义头尾</yp-button>
    <yp-button @click="propOpen = true">默认 footer + 文案</yp-button>
    <yp-button @click="noHeader = true">无头部</yp-button>
    <yp-drawer v-model="slotOpen" :closable="true">
      <template #header> <div>自定义头部</div> </template>
      <p>抽屉的内容</p>
      <template #footer>
        <yp-button @click="slotOpen = false">取消</yp-button>
        <yp-button theme="primary" @click="slotOpen = false">确定</yp-button>
      </template>
    </yp-drawer>
    <yp-drawer
      v-model="propOpen"
      title="抽屉标题"
      :footer="true"
      ok-text="确认"
      cancel-text="取消"
      :closable="true"
      @ok="propOpen = false"
      @cancel="propOpen = false"
    >
      <p>通过 okText / cancelText 自定义按钮文案。</p>
    </yp-drawer>
    <yp-drawer
      v-model="noHeader"
      :with-header="false"
      :footer="true"
      @ok="noHeader = false"
      @cancel="noHeader = false"
    >
      <p>withHeader=false 时不展示头部区域。</p>
    </yp-drawer>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>`,
  react: `import { useState } from 'react'
import { Button, Drawer } from 'yp-react'

export function Demo() {
  const [slotOpen, setSlotOpen] = useState(false)
const [propOpen, setPropOpen] = useState(false)
const [noHeader, setNoHeader] = useState(false)
  return (
    <>
      <div className="demo-row">
          <Button onClick={() => { slotOpen = true }}>插槽自定义头尾</Button>
          <Button onClick={() => { propOpen = true }}>默认 footer + 文案</Button>
          <Button onClick={() => { noHeader = true }}>无头部</Button>
          <Drawer value={slotOpen} onChange={setslotOpen} closable={true}>
            <> <div>自定义头部</div> </>
            <p>抽屉的内容</p>
            <>
              <Button onClick={() => { slotOpen = false }}>取消</Button>
              <Button theme="primary" onClick={() => { slotOpen = false }}>确定</Button>
            </>
          </Drawer>
          <Drawer
            value={propOpen} onChange={setpropOpen}
            title="抽屉标题"
            footer={true}
            okText="确认"
            cancelText="取消"
            closable={true}
            onOk={() => { propOpen = false }}
            onCancel={() => { propOpen = false }}
          >
            <p>通过 okText / cancelText 自定义按钮文案。</p>
          </Drawer>
          <Drawer
            value={noHeader} onChange={setnoHeader}
            withHeader={false}
            footer={true}
            onOk={() => { noHeader = false }}
            onCancel={() => { noHeader = false }}
          >
            <p>withHeader=false 时不展示头部区域。</p>
          </Drawer>
        </div>
    </>
  )
}`,
};
export const destroyCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Button, Drawer, Input } from 'yp-plus'

const open = ref(false)
const keep = ref(false)
const textA = ref('')
const textB = ref('')
</script>

<template>
  <div class="demo-row">
    <YpButton @click="open = true">关闭时销毁</YpButton>
    <YpButton @click="keep = true">关闭后保留</YpButton>
    <YpDrawer
      v-model="open"
      title="destroyOnClose"
      destroy-on-close
      :footer="true"
      @ok="open = false"
      @cancel="open = false"
    >
      <p>关闭后从 DOM 销毁内容（含退出动画结束后）。</p>
      <YpInput v-model="textA" placeholder="输入后关闭再打开会重置" block />
    </YpDrawer>
    <YpDrawer
      v-model="keep"
      title="保留节点"
      :footer="true"
      @ok="keep = false"
      @cancel="keep = false"
    >
      <p>默认关闭后保留节点，再次打开可保留输入。</p>
      <YpInput v-model="textB" placeholder="输入内容会保留" block />
    </YpDrawer>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>`,
  vue2: `<script>
import { Button, Drawer, Input } from 'yp-ui'

export default {
  data() {
    return {
    open: false)
const keep = ref(false)
const textA = ref('')
const textB = ref('',
    }
  },
}
</script>

<template>
  <div class="demo-row">
    <yp-button @click="open = true">关闭时销毁</yp-button>
    <yp-button @click="keep = true">关闭后保留</yp-button>
    <yp-drawer
      v-model="open"
      title="destroyOnClose"
      destroy-on-close
      :footer="true"
      @ok="open = false"
      @cancel="open = false"
    >
      <p>关闭后从 DOM 销毁内容（含退出动画结束后）。</p>
      <yp-input v-model="textA" placeholder="输入后关闭再打开会重置" block />
    </yp-drawer>
    <yp-drawer
      v-model="keep"
      title="保留节点"
      :footer="true"
      @ok="keep = false"
      @cancel="keep = false"
    >
      <p>默认关闭后保留节点，再次打开可保留输入。</p>
      <yp-input v-model="textB" placeholder="输入内容会保留" block />
    </yp-drawer>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>`,
  react: `import { useState } from 'react'
import { Button, Drawer, Input } from 'yp-react'

export function Demo() {
  const [open, setOpen] = useState(false)
const [keep, setKeep] = useState(false)
const [textA, setTextA] = useState('')
const [textB, setTextB] = useState('')
  return (
    <>
      <div className="demo-row">
          <Button onClick={() => { open = true }}>关闭时销毁</Button>
          <Button onClick={() => { keep = true }}>关闭后保留</Button>
          <Drawer
            value={open} onChange={setopen}
            title="destroyOnClose"
            destroy-on-close
            footer={true}
            onOk={() => { open = false }}
            onCancel={() => { open = false }}
          >
            <p>关闭后从 DOM 销毁内容（含退出动画结束后）。</p>
            <Input value={textA} onChange={settextA} placeholder="输入后关闭再打开会重置" block />
          </Drawer>
          <Drawer
            value={keep} onChange={setkeep}
            title="保留节点"
            footer={true}
            onOk={() => { keep = false }}
            onCancel={() => { keep = false }}
          >
            <p>默认关闭后保留节点，再次打开可保留输入。</p>
            <Input value={textB} onChange={settextB} placeholder="输入内容会保留" block />
          </Drawer>
        </div>
    </>
  )
}`,
};
export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Button, Drawer } from 'yp-plus'

const noMaskClose = ref(false)
const loading = ref(false)
const confirmLoading = ref(false)
function onSubmit() { confirmLoading.value = true
setTimeout(() => { confirmLoading.value = false
loading.value = false }, 1200)
}
</script>

<template>
  <div class="demo-row">
    <YpButton @click="noMaskClose = true">禁止点遮罩关闭</YpButton>
    <YpButton @click="loading = true">确认按钮 loading</YpButton>
    <YpDrawer
      v-model="noMaskClose"
      title="需点按钮关闭"
      :mask-closable="false"
      :keyboard="false"
      :footer="true"
      ok-text="知道了"
      @ok="noMaskClose = false"
      @cancel="noMaskClose = false"
    >
      <p>
        maskClosable=false 且 keyboard=false 时，点击遮罩或按 Esc 不会关闭。
      </p>
    </YpDrawer>
    <YpDrawer
      v-model="loading"
      title="提交中"
      :footer="true"
      :confirm-loading="confirmLoading"
      @ok="onSubmit"
      @cancel="loading = false"
    >
      <p>点击确定后模拟异步提交，confirmLoading 禁用确定按钮。</p>
    </YpDrawer>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Button, Drawer } from 'yp-ui'

const noMaskClose = ref(false)
const loading = ref(false)
const confirmLoading = ref(false)
function onSubmit() { confirmLoading.value = true
setTimeout(() => { confirmLoading.value = false
loading.value = false }, 1200)
}
</script>

<template>
  <div class="demo-row">
    <yp-button @click="noMaskClose = true">禁止点遮罩关闭</yp-button>
    <yp-button @click="loading = true">确认按钮 loading</yp-button>
    <yp-drawer
      v-model="noMaskClose"
      title="需点按钮关闭"
      :mask-closable="false"
      :keyboard="false"
      :footer="true"
      ok-text="知道了"
      @ok="noMaskClose = false"
      @cancel="noMaskClose = false"
    >
      <p>
        maskClosable=false 且 keyboard=false 时，点击遮罩或按 Esc 不会关闭。
      </p>
    </yp-drawer>
    <yp-drawer
      v-model="loading"
      title="提交中"
      :footer="true"
      :confirm-loading="confirmLoading"
      @ok="onSubmit"
      @cancel="loading = false"
    >
      <p>点击确定后模拟异步提交，confirmLoading 禁用确定按钮。</p>
    </yp-drawer>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>`,
  react: `import { useState } from 'react'
import { Button, Drawer } from 'yp-react'

export function Demo() {
  const [noMaskClose, setNoMaskClose] = useState(false)
const [loading, setLoading] = useState(false)
const [confirmLoading, setConfirmLoading] = useState(false)
function onSubmit() { confirmLoading.value = true
setTimeout(() => { confirmLoading.value = false
loading.value = false }, 1200)
  }
return (
    <>
      <div className="demo-row">
          <Button onClick={() => { noMaskClose = true }}>禁止点遮罩关闭</Button>
          <Button onClick={() => { loading = true }}>确认按钮 loading</Button>
          <Drawer
            value={noMaskClose} onChange={setnoMaskClose}
            title="需点按钮关闭"
            maskClosable={false}
            keyboard={false}
            footer={true}
            okText="知道了"
            onOk={() => { noMaskClose = false }}
            onCancel={() => { noMaskClose = false }}
          >
            <p>
              maskClosable=false 且 keyboard=false 时，点击遮罩或按 Esc 不会关闭。
            </p>
          </Drawer>
          <Drawer
            value={loading} onChange={setloading}
            title="提交中"
            footer={true}
            confirmLoading={confirmLoading}
            onOk={onSubmit}
            onCancel={() => { loading = false }}
          >
            <p>点击确定后模拟异步提交，confirmLoading 禁用确定按钮。</p>
          </Drawer>
        </div>
    </>
  )
}`,
};
