import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Radio, RadioGroup } from 'yp-plus'

const val = ref('a')
const bordered = ref('1')
</script>

<template>
  <div class="demo-col">
    <YpRadioGroup v-model="val">
      <YpRadio value="a">选项 A</YpRadio> <YpRadio value="b">选项 B</YpRadio>
      <YpRadio value="c" disabled>禁用项</YpRadio>
    </YpRadioGroup>
    <YpRadioGroup v-model="bordered" size="sm">
      <YpRadio value="1" border>边框 A</YpRadio>
      <YpRadio value="2" border>边框 B</YpRadio>
      <YpRadio value="3" border disabled>禁用</YpRadio>
    </YpRadioGroup>
    <YpRadioGroup v-model="val" :options="['苹果', '香蕉', '橙子']" />
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 20px;
  align-items: flex-start;
}
</style>`,
  vue2: `<script>
import { Radio, RadioGroup } from 'yp-ui'

export default {
  data() {
    return {
    val: 'a')
const bordered = ref('1',
    }
  },
}
</script>

<template>
  <div class="demo-col">
    <yp-radio-group v-model="val">
      <yp-radio value="a">选项 A</yp-radio> <yp-radio value="b">选项 B</yp-radio>
      <yp-radio value="c" disabled>禁用项</yp-radio>
    </yp-radio-group>
    <yp-radio-group v-model="bordered" size="sm">
      <yp-radio value="1" border>边框 A</yp-radio>
      <yp-radio value="2" border>边框 B</yp-radio>
      <yp-radio value="3" border disabled>禁用</yp-radio>
    </yp-radio-group>
    <yp-radio-group v-model="val" :options="['苹果', '香蕉', '橙子']" />
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 20px;
  align-items: flex-start;
}
</style>`,
  react: `import { useState } from 'react'
import { Radio, RadioGroup } from 'yp-react'

export function Demo() {
  const [val, setVal] = useState('a')
const [bordered, setBordered] = useState('1')
  return (
    <>
      <div className="demo-col">
          <RadioGroup value={val} onChange={setval}>
            <Radio value="a">选项 A</Radio> <Radio value="b">选项 B</Radio>
            <Radio value="c" disabled>禁用项</Radio>
          </RadioGroup>
          <RadioGroup value={bordered} onChange={setbordered} size="sm">
            <Radio value="1" border>边框 A</Radio>
            <Radio value="2" border>边框 B</Radio>
            <Radio value="3" border disabled>禁用</Radio>
          </RadioGroup>
          <RadioGroup value={val} onChange={setval} options={['苹果', '香蕉', '橙子']} />
        </div>
    </>
  )
}`,
};
export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Radio, RadioButton, RadioGroup } from 'yp-plus'

const button = ref('1')
const solid = ref('a')
const vertical = ref('x')
const uncheck = ref('on')
</script>

<template>
  <div class="demo-col">
    <YpRadioGroup v-model="button" option-type="button" size="md">
      <YpRadioButton value="1">按钮 1</YpRadioButton>
      <YpRadioButton value="2">按钮 2</YpRadioButton>
      <YpRadioButton value="3">按钮 3</YpRadioButton>
    </YpRadioGroup>
    <YpRadioGroup
      v-model="solid"
      option-type="button"
      button-style="solid"
      fill="#0d9488"
      block
    >
      <YpRadio value="a">实心 A</YpRadio> <YpRadio value="b">实心 B</YpRadio>
      <YpRadio value="c">实心 C</YpRadio>
    </YpRadioGroup>
    <YpRadioGroup v-model="vertical" vertical>
      <YpRadio value="x">竖排 X</YpRadio> <YpRadio value="y">竖排 Y</YpRadio>
      <YpRadio value="z">竖排 Z</YpRadio>
    </YpRadioGroup>
    <YpRadioGroup v-model="uncheck" allow-uncheck>
      <YpRadio value="on">可再次点击取消（TD）</YpRadio>
      <YpRadio value="off">另一项</YpRadio>
    </YpRadioGroup>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 20px;
  align-items: flex-start;
  width: 100%;
}
</style>`,
  vue2: `<script>
import { Radio, RadioButton, RadioGroup } from 'yp-ui'

export default {
  data() {
    return {
    button: '1')
const solid = ref('a')
const vertical = ref('x')
const uncheck = ref('on',
    }
  },
}
</script>

<template>
  <div class="demo-col">
    <yp-radio-group v-model="button" option-type="button" size="md">
      <yp-radio-button value="1">按钮 1</yp-radio-button>
      <yp-radio-button value="2">按钮 2</yp-radio-button>
      <yp-radio-button value="3">按钮 3</yp-radio-button>
    </yp-radio-group>
    <yp-radio-group
      v-model="solid"
      option-type="button"
      button-style="solid"
      fill="#0d9488"
      block
    >
      <yp-radio value="a">实心 A</yp-radio> <yp-radio value="b">实心 B</yp-radio>
      <yp-radio value="c">实心 C</yp-radio>
    </yp-radio-group>
    <yp-radio-group v-model="vertical" vertical>
      <yp-radio value="x">竖排 X</yp-radio> <yp-radio value="y">竖排 Y</yp-radio>
      <yp-radio value="z">竖排 Z</yp-radio>
    </yp-radio-group>
    <yp-radio-group v-model="uncheck" allow-uncheck>
      <yp-radio value="on">可再次点击取消（TD）</yp-radio>
      <yp-radio value="off">另一项</yp-radio>
    </yp-radio-group>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 20px;
  align-items: flex-start;
  width: 100%;
}
</style>`,
  react: `import { useState } from 'react'
import { Radio, RadioButton, RadioGroup } from 'yp-react'

export function Demo() {
  const [button, setButton] = useState('1')
const [solid, setSolid] = useState('a')
const [vertical, setVertical] = useState('x')
const [uncheck, setUncheck] = useState('on')
  return (
    <>
      <div className="demo-col">
          <RadioGroup value={button} onChange={setbutton} optionType="button" size="md">
            <RadioButton value="1">按钮 1</RadioButton>
            <RadioButton value="2">按钮 2</RadioButton>
            <RadioButton value="3">按钮 3</RadioButton>
          </RadioGroup>
          <RadioGroup
            value={solid} onChange={setsolid}
            optionType="button"
            buttonStyle="solid"
            fill="#0d9488"
            block
          >
            <Radio value="a">实心 A</Radio> <Radio value="b">实心 B</Radio>
            <Radio value="c">实心 C</Radio>
          </RadioGroup>
          <RadioGroup value={vertical} onChange={setvertical} vertical>
            <Radio value="x">竖排 X</Radio> <Radio value="y">竖排 Y</Radio>
            <Radio value="z">竖排 Z</Radio>
          </RadioGroup>
          <RadioGroup value={uncheck} onChange={setuncheck} allow-uncheck>
            <Radio value="on">可再次点击取消（TD）</Radio>
            <Radio value="off">另一项</Radio>
          </RadioGroup>
        </div>
    </>
  )
}`,
};
