import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Switch } from 'yp-plus'

const on = ref(true)
const mode = ref('on')
</script>

<template>
  <div class="demo-col">
    <YpSwitch v-model="on" />
    <YpSwitch
      v-model="mode"
      active-value="on"
      inactive-value="off"
      active-text="开"
      inactive-text="关"
    />
    <YpSwitch
      v-model="on"
      inline-prompt
      active-text="开"
      inactive-text="关"
      active-color="#0d9488"
    />
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
  align-items: flex-start;
}
</style>`,
  vue2: `<script>
import { Switch } from 'yp-ui'

export default {
  data() {
return {
    on: true)
const mode = ref('on',
    }
  },
}
</script>

<template>
  <div class="demo-col">
    <yp-switch v-model="on" />
    <yp-switch
      v-model="mode"
      active-value="on"
      inactive-value="off"
      active-text="开"
      inactive-text="关"
    />
    <yp-switch
      v-model="on"
      inline-prompt
      active-text="开"
      inactive-text="关"
      active-color="#0d9488"
    />
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
  align-items: flex-start;
}
</style>`,
  react: `import { useState } from 'react'
import { Switch } from 'yp-react'

export function Demo() {
const [on, setOn] = useState(true)
const [mode, setMode] = useState('on')
  return (
    <>
      <div className="demo-col">
          <Switch value={on} onChange={seton} />
          <Switch
            value={mode} onChange={setmode}
            activeValue="on"
            inactiveValue="off"
            activeText="开"
            inactiveText="关" />
          <Switch
            value={on} onChange={seton}
            inline-prompt
            activeText="开"
            inactiveText="关"
            activeColor="#0d9488" />
        </div>
    </>
  )
}`,
};
export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Switch } from 'yp-plus'

const sizeVal = ref(false)
const asyncVal = ref(false)
const pending = ref(false)
async function beforeChange() {
pending.value = true
await new Promise((r) => setTimeout(r, 600))
pending.value = false
return true
}
</script>

<template>
  <div class="demo-col">
    <div class="demo-row">
      <YpSwitch v-model="sizeVal" size="sm" /> <YpSwitch v-model="sizeVal" />
      <YpSwitch v-model="sizeVal" size="lg" />
      <YpSwitch v-model="sizeVal" :round="false" />
    </div>
    <div class="demo-list">
      <div class="demo-item">
        <YpSwitch :model-value="true" loading />
        <span class="demo-item__label">loading（不可点）</span>
      </div>
      <div class="demo-item">
        <YpSwitch :model-value="true" disabled />
        <span class="demo-item__label">disabled</span>
      </div>
      <div class="demo-item">
        <YpSwitch :model-value="true" readonly />
        <span class="demo-item__label">readonly（不可切换）</span>
      </div>
      <div class="demo-item">
        <YpSwitch
          v-model="asyncVal"
          :loading="pending"
          :before-change="beforeChange"
        />
        <span class="demo-item__label">beforeChange（可切换，先 loading）</span>
      </div>
    </div>
    <YpSwitch
      v-model="sizeVal"
      inline-prompt
      checked-children="ON"
      un-checked-children="OFF"
      :width="56"
    />
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
  align-items: flex-start;
}
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}
.demo-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}
.demo-item {
  display: flex;
  align-items: center;
  gap: 10px;
}
.demo-item__label {
  font-size: 13px;
  color: var(--yp-color-text-secondary, #666);
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Switch } from 'yp-ui'

const sizeVal = ref(false)
const asyncVal = ref(false)
const pending = ref(false)
async function beforeChange() {
pending.value = true
await new Promise((r) => setTimeout(r, 600))
pending.value = false
return true
}
</script>

<template>
  <div class="demo-col">
    <div class="demo-row">
      <yp-switch v-model="sizeVal" size="sm" /> <yp-switch v-model="sizeVal" />
      <yp-switch v-model="sizeVal" size="lg" />
      <yp-switch v-model="sizeVal" :round="false" />
    </div>
    <div class="demo-list">
      <div class="demo-item">
        <yp-switch :model-value="true" loading />
        <span class="demo-item__label">loading（不可点）</span>
      </div>
      <div class="demo-item">
        <yp-switch :model-value="true" disabled />
        <span class="demo-item__label">disabled</span>
      </div>
      <div class="demo-item">
        <yp-switch :model-value="true" readonly />
        <span class="demo-item__label">readonly（不可切换）</span>
      </div>
      <div class="demo-item">
        <yp-switch
          v-model="asyncVal"
          :loading="pending"
          :before-change="beforeChange"
        />
        <span class="demo-item__label">beforeChange（可切换，先 loading）</span>
      </div>
    </div>
    <yp-switch
      v-model="sizeVal"
      inline-prompt
      checked-children="ON"
      un-checked-children="OFF"
      :width="56"
    />
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
  align-items: flex-start;
}
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}
.demo-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}
.demo-item {
  display: flex;
  align-items: center;
  gap: 10px;
}
.demo-item__label {
  font-size: 13px;
  color: var(--yp-color-text-secondary, #666);
}
</style>`,
  react: `import { useState } from 'react'
import { Switch } from 'yp-react'

export function Demo() {
const [sizeVal, setSizeVal] = useState(false)
const [asyncVal, setAsyncVal] = useState(false)
const [pending, setPending] = useState(false)
  async function beforeChange() {
pending.value = true
await new Promise((r) => setTimeout(r, 600))
pending.value = false
return true
}
return (
    <>
      <div className="demo-col">
          <div className="demo-row">
            <Switch value={sizeVal} onChange={setsizeVal} size="sm" /> <Switch value={sizeVal} onChange={setsizeVal} />
            <Switch value={sizeVal} onChange={setsizeVal} size="lg" />
            <Switch value={sizeVal} onChange={setsizeVal} round={false} />
          </div>
          <div className="demo-list">
            <div className="demo-item">
              <Switch modelValue={true}
loading />
              <span className="demo-item__label">loading（不可点）</span>
            </div>
            <div className="demo-item">
              <Switch modelValue={true} disabled />
              <span className="demo-item__label">disabled</span>
            </div>
            <div className="demo-item">
              <Switch modelValue={true} readonly />
              <span className="demo-item__label">readonly（不可切换）</span>
            </div>
            <div className="demo-item">
              <Switch
                value={asyncVal} onChange={setasyncVal}
                loading={pending}
                beforeChange={beforeChange} />
              <span className="demo-item__label">beforeChange（可切换，先 loading）</span>
            </div>
          </div>
          <Switch
            value={sizeVal} onChange={setsizeVal}
            inline-prompt
            checkedChildren="ON"
            unCheckedChildren="OFF"
            width={56} />
        </div>
    </>
  )
}`,
};
