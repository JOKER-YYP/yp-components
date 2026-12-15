import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { Cascader } from 'yp-plus'

import { regionOptions } from './options'
const path = ref<Array<string | number>>([])
</script>

<template>
  <div class="demo-col">
    <YpCascader
      v-model="path"
      :options="regionOptions"
      clearable
      placeholder="请选择地区"
      style="width: 280px"
    />
    <p class="demo-value">
      当前值：{{ path.length ? JSON.stringify(path) : "空" }}
    </p>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.demo-value {
  margin: 0;
  font-size: 13px;
  color: var(--yp-color-text-secondary, #666);
}
</style>`,
  vue2: `<script>
import { Cascader } from 'yp-ui'
import { regionOptions } from './options'

const path = ref<Array<string | number>>([])
</script>

<template>
  <div class="demo-col">
    <yp-cascader
      v-model="path"
      :options="regionOptions"
      clearable
      placeholder="请选择地区"
      style="width: 280px"
    />
    <p class="demo-value">
      当前值：{{ path.length ? JSON.stringify(path) : "空" }}
    </p>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.demo-value {
  margin: 0;
  font-size: 13px;
  color: var(--yp-color-text-secondary, #666);
}
</style>`,
  react: `import { Cascader } from 'yp-react'

export function Demo() {
  const path = ref<Array<string | number>>([])
  return (
    <>
      <div className="demo-col">
          <Cascader
            value={path} onChange={setpath}
            options={regionOptions}
            clearable
            placeholder="请选择地区"
            style={{ width: 280 }} />
          <p className="demo-value">
            当前值：{{ path.length ? JSON.stringify(path) : "空" }}
          </p>
        </div>
    </>
  )
}`,
};
export const clearableCodes: DemoCodes = {
  vue3: `<script setup>
import { Cascader } from 'yp-plus'

import { regionOptions } from './options'
const path = ref<Array<string | number>>(['zhejiang', 'hangzhou', 'xihu'])
</script>

<template>
  <YpCascader
    v-model="path"
    :options="regionOptions"
    clearable
    placeholder="可清空"
    style="width: 280px"
  />
</template>`,
  vue2: `<script>
import { Cascader } from 'yp-ui'
import { regionOptions } from './options'

const path = ref<Array<string | number>>(['zhejiang', 'hangzhou', 'xihu'])
</script>

<template>
  <yp-cascader
    v-model="path"
    :options="regionOptions"
    clearable
    placeholder="可清空"
    style="width: 280px"
  />
</template>`,
  react: `import { Cascader } from 'yp-react'

export function Demo() {
  const path = ref<Array<string | number>>(['zhejiang', 'hangzhou', 'xihu'])
  return (
    <>
      <Cascader
          value={path} onChange={setpath}
          options={regionOptions}
          clearable
          placeholder="可清空"
          style={{ width: 280 }} />
    </>
  )
}`,
};
export const checkStrictlyCodes: DemoCodes = {
  vue3: `<script setup>
import { Cascader } from 'yp-plus'

import { regionOptions } from './options'
const path = ref<Array<string | number>>(['zhejiang'])
</script>

<template>
  <div class="demo-col">
    <p class="demo-note">
      <code>change-on-select</code> /
      <code>check-strictly</code>：可选中任意一级。
    </p>
    <YpCascader
      v-model="path"
      :options="regionOptions"
      change-on-select
      clearable
      placeholder="可选任意一级"
      style="width: 280px"
    />
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.demo-note {
  margin: 0;
  font-size: 13px;
  color: var(--yp-color-text-secondary, #666);
}
</style>`,
  vue2: `<script>
import { Cascader } from 'yp-ui'
import { regionOptions } from './options'

const path = ref<Array<string | number>>(['zhejiang'])
</script>

<template>
  <div class="demo-col">
    <p class="demo-note">
      <code>change-on-select</code> /
      <code>check-strictly</code>：可选中任意一级。
    </p>
    <yp-cascader
      v-model="path"
      :options="regionOptions"
      change-on-select
      clearable
      placeholder="可选任意一级"
      style="width: 280px"
    />
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.demo-note {
  margin: 0;
  font-size: 13px;
  color: var(--yp-color-text-secondary, #666);
}
</style>`,
  react: `import { Cascader } from 'yp-react'

export function Demo() {
  const path = ref<Array<string | number>>(['zhejiang'])
  return (
    <>
      <div className="demo-col">
          <p className="demo-note">
            <code>change-on-select</code> /
            <code>check-strictly</code>：可选中任意一级。
          </p>
          <Cascader
            value={path} onChange={setpath}
            options={regionOptions}
            change-on-select
            clearable
            placeholder="可选任意一级"
            style={{ width: 280 }} />
        </div>
    </>
  )
}`,
};
export const hoverCodes: DemoCodes = {
  vue3: `<script setup>
import { Cascader } from 'yp-plus'

import { regionOptions } from './options'
const path = ref<Array<string | number>>([])
</script>

<template>
  <div class="demo-col">
    <p class="demo-note">
      <code>expand-trigger="hover"</code>：悬停展开下一级。
    </p>
    <YpCascader
      v-model="path"
      :options="regionOptions"
      expand-trigger="hover"
      clearable
      placeholder="悬停展开"
      style="width: 280px"
    />
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.demo-note {
  margin: 0;
  font-size: 13px;
  color: var(--yp-color-text-secondary, #666);
}
</style>`,
  vue2: `<script>
import { Cascader } from 'yp-ui'
import { regionOptions } from './options'

const path = ref<Array<string | number>>([])
</script>

<template>
  <div class="demo-col">
    <p class="demo-note">
      <code>expand-trigger="hover"</code>：悬停展开下一级。
    </p>
    <yp-cascader
      v-model="path"
      :options="regionOptions"
      expand-trigger="hover"
      clearable
      placeholder="悬停展开"
      style="width: 280px"
    />
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.demo-note {
  margin: 0;
  font-size: 13px;
  color: var(--yp-color-text-secondary, #666);
}
</style>`,
  react: `import { Cascader } from 'yp-react'

export function Demo() {
  const path = ref<Array<string | number>>([])
  return (
    <>
      <div className="demo-col">
          <p className="demo-note">
            <code>expand-trigger="hover"</code>：悬停展开下一级。
          </p>
          <Cascader
            value={path} onChange={setpath}
            options={regionOptions}
            expandTrigger="hover"
            clearable
            placeholder="悬停展开"
            style={{ width: 280 }} />
        </div>
    </>
  )
}`,
};
export const filterableCodes: DemoCodes = {
  vue3: `<script setup>
import { Cascader } from 'yp-plus'

import { regionOptions } from './options'
const path = ref<Array<string | number> | null>(null)
</script>

<template>
  <div class="demo-col">
    <p class="demo-note">
      <code>filterable</code> / <code>showSearch</code>：输入关键字过滤路径。
    </p>
    <YpCascader
      v-model="path"
      :options="regionOptions"
      filterable
      clearable
      placeholder="输入地区名搜索"
      style="width: 320px"
    />
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.demo-note {
  margin: 0;
  font-size: 13px;
  color: var(--yp-color-text-secondary, #666);
}
</style>`,
  vue2: `<script>
import { Cascader } from 'yp-ui'
import { regionOptions } from './options'

const path = ref<Array<string | number> | null>(null)
</script>

<template>
  <div class="demo-col">
    <p class="demo-note">
      <code>filterable</code> / <code>showSearch</code>：输入关键字过滤路径。
    </p>
    <yp-cascader
      v-model="path"
      :options="regionOptions"
      filterable
      clearable
      placeholder="输入地区名搜索"
      style="width: 320px"
    />
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.demo-note {
  margin: 0;
  font-size: 13px;
  color: var(--yp-color-text-secondary, #666);
}
</style>`,
  react: `import { Cascader } from 'yp-react'

export function Demo() {
  const path = ref<Array<string | number> | null>(null)
  return (
    <>
      <div className="demo-col">
          <p className="demo-note">
            <code>filterable</code> / <code>showSearch</code>：输入关键字过滤路径。
          </p>
          <Cascader
            value={path} onChange={setpath}
            options={regionOptions}
            filterable
            clearable
            placeholder="输入地区名搜索"
            style={{ width: 320 }} />
        </div>
    </>
  )
}`,
};
export const multipleCodes: DemoCodes = {
  vue3: `<script setup>
import { Cascader } from 'yp-plus'

import { regionOptions } from './options'
const paths = ref<Array<Array<string | number>>>([ ['zhejiang', 'hangzhou', 'xihu'], ['jiangsu', 'nanjing', 'xuanwu'], ])
</script>

<template>
  <div class="demo-col">
    <YpCascader
      v-model="paths"
      :options="regionOptions"
      multiple
      clearable
      :max-tag-count="2"
      placeholder="多选地区"
      style="width: 100%; max-width: 420px"
    />
    <YpCascader
      v-model="paths"
      :options="regionOptions"
      multiple
      filterable
      clearable
      placeholder="多选 + 可搜索"
      style="width: 100%; max-width: 420px"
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
import { Cascader } from 'yp-ui'
import { regionOptions } from './options'

const paths = ref<Array<Array<string | number>>>([ ['zhejiang', 'hangzhou', 'xihu'], ['jiangsu', 'nanjing', 'xuanwu'], ])
</script>

<template>
  <div class="demo-col">
    <yp-cascader
      v-model="paths"
      :options="regionOptions"
      multiple
      clearable
      :max-tag-count="2"
      placeholder="多选地区"
      style="width: 100%; max-width: 420px"
    />
    <yp-cascader
      v-model="paths"
      :options="regionOptions"
      multiple
      filterable
      clearable
      placeholder="多选 + 可搜索"
      style="width: 100%; max-width: 420px"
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
  react: `import { Cascader } from 'yp-react'

export function Demo() {
  const paths = ref<Array<Array<string | number>>>([ ['zhejiang', 'hangzhou', 'xihu'], ['jiangsu', 'nanjing', 'xuanwu'], ])
  return (
    <>
      <div className="demo-col">
          <Cascader
            value={paths} onChange={setpaths}
            options={regionOptions}
            multiple
            clearable
            maxTagCount={2}
            placeholder="多选地区"
            style={{ width: 420 }} />
          <Cascader
            value={paths} onChange={setpaths}
            options={regionOptions}
            multiple
            filterable
            clearable
            placeholder="多选 + 可搜索"
            style={{ width: 420 }} />
        </div>
    </>
  )
}`,
};
export const customFieldCodes: DemoCodes = {
  vue3: `<script setup>
import { Cascader } from 'yp-plus'

import { customFieldOptions } from './options'
const path = ref<Array<string | number>>([])
</script>

<template>
  <div class="demo-col">
    <p class="demo-note">
      <code>label-field</code> / <code>value-field</code> /
      <code>children-field</code> （也可用 <code>fieldNames</code> /
      <code>keys</code>）。
    </p>
    <YpCascader
      v-model="path"
      :options="customFieldOptions"
      label-field="whateverLabel"
      value-field="whateverValue"
      children-field="whateverChildren"
      clearable
      placeholder="自定义字段"
      style="width: 280px"
    />
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.demo-note {
  margin: 0;
  font-size: 13px;
  color: var(--yp-color-text-secondary, #666);
}
</style>`,
  vue2: `<script>
import { Cascader } from 'yp-ui'
import { customFieldOptions } from './options'

const path = ref<Array<string | number>>([])
</script>

<template>
  <div class="demo-col">
    <p class="demo-note">
      <code>label-field</code> / <code>value-field</code> /
      <code>children-field</code> （也可用 <code>fieldNames</code> /
      <code>keys</code>）。
    </p>
    <yp-cascader
      v-model="path"
      :options="customFieldOptions"
      label-field="whateverLabel"
      value-field="whateverValue"
      children-field="whateverChildren"
      clearable
      placeholder="自定义字段"
      style="width: 280px"
    />
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.demo-note {
  margin: 0;
  font-size: 13px;
  color: var(--yp-color-text-secondary, #666);
}
</style>`,
  react: `import { Cascader } from 'yp-react'

export function Demo() {
  const path = ref<Array<string | number>>([])
  return (
    <>
      <div className="demo-col">
          <p className="demo-note">
            <code>label-field</code> / <code>value-field</code> /
            <code>children-field</code> （也可用 <code>fieldNames</code> /
            <code>keys</code>）。
          </p>
          <Cascader
            value={path} onChange={setpath}
            options={customFieldOptions}
            labelField="whateverLabel"
            valueField="whateverValue"
            childrenField="whateverChildren"
            clearable
            placeholder="自定义字段"
            style={{ width: 280 }} />
        </div>
    </>
  )
}`,
};
export const showPathCodes: DemoCodes = {
  vue3: `<script setup>
import { Cascader } from 'yp-plus'

import { regionOptions } from './options'
const path = ref<Array<string | number>>(['zhejiang', 'hangzhou', 'xihu'])
</script>

<template>
  <div class="demo-col">
    <div class="demo-item">
      <span class="demo-label">显示完整路径（默认）</span>
      <YpCascader
        v-model="path"
        :options="regionOptions"
        clearable
        style="width: 280px"
      />
    </div>
    <div class="demo-item">
      <span class="demo-label"
        >仅末级：show-all-levels=false / show-path=false</span
      >
      <YpCascader
        v-model="path"
        :options="regionOptions"
        :show-all-levels="false"
        clearable
        style="width: 280px"
      />
    </div>
    <div class="demo-item">
      <span class="demo-label">自定义分隔符 separator=" - "</span>
      <YpCascader
        v-model="path"
        :options="regionOptions"
        separator=" - "
        clearable
        style="width: 280px"
      />
    </div>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.demo-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.demo-label {
  font-size: 13px;
  color: var(--yp-color-text-secondary, #666);
}
</style>`,
  vue2: `<script>
import { Cascader } from 'yp-ui'
import { regionOptions } from './options'

const path = ref<Array<string | number>>(['zhejiang', 'hangzhou', 'xihu'])
</script>

<template>
  <div class="demo-col">
    <div class="demo-item">
      <span class="demo-label">显示完整路径（默认）</span>
      <yp-cascader
        v-model="path"
        :options="regionOptions"
        clearable
        style="width: 280px"
      />
    </div>
    <div class="demo-item">
      <span class="demo-label"
        >仅末级：show-all-levels=false / show-path=false</span
      >
      <yp-cascader
        v-model="path"
        :options="regionOptions"
        :show-all-levels="false"
        clearable
        style="width: 280px"
      />
    </div>
    <div class="demo-item">
      <span class="demo-label">自定义分隔符 separator=" - "</span>
      <yp-cascader
        v-model="path"
        :options="regionOptions"
        separator=" - "
        clearable
        style="width: 280px"
      />
    </div>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.demo-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.demo-label {
  font-size: 13px;
  color: var(--yp-color-text-secondary, #666);
}
</style>`,
  react: `import { Cascader } from 'yp-react'

export function Demo() {
  const path = ref<Array<string | number>>(['zhejiang', 'hangzhou', 'xihu'])
  return (
    <>
      <div className="demo-col">
          <div className="demo-item">
            <span className="demo-label">显示完整路径（默认）</span>
            <Cascader
              value={path} onChange={setpath}
              options={regionOptions}
              clearable
              style={{ width: 280 }} />
          </div>
          <div className="demo-item">
            <span className="demo-label"
              >仅末级：show-all-levels=false / show-path=false</span
            >
            <Cascader
              value={path} onChange={setpath}
              options={regionOptions}
              showAllLevels={false}
              clearable
              style={{ width: 280 }} />
          </div>
          <div className="demo-item">
            <span className="demo-label">自定义分隔符 separator=" - "</span>
            <Cascader
              value={path} onChange={setpath}
              options={regionOptions}
              separator=" - "
              clearable
              style={{ width: 280 }} />
          </div>
        </div>
    </>
  )
}`,
};
export const statusCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Cascader, RadioButton, RadioGroup } from 'yp-plus'

import { regionOptions } from './options'
const size = ref('medium')
const path = ref<Array<string | number>>(['zhejiang', 'hangzhou', 'xihu'])
</script>

<template>
  <div class="demo-col">
    <YpRadioGroup v-model="size" option-type="button" size="sm">
      <YpRadioButton value="small">small</YpRadioButton>
      <YpRadioButton value="medium">medium</YpRadioButton>
      <YpRadioButton value="large">large</YpRadioButton>
    </YpRadioGroup>
    <div class="demo-row">
      <YpCascader
        v-model="path"
        :options="regionOptions"
        :size="size"
        placeholder="默认"
        style="width: 200px"
      />
      <YpCascader
        :options="regionOptions"
        :size="size"
        disabled
        placeholder="禁用"
        style="width: 200px"
      />
      <YpCascader
        :options="regionOptions"
        :size="size"
        :show-arrow="false"
        placeholder="无箭头"
        style="width: 200px"
      />
    </div>
    <div class="demo-row">
      <YpCascader
        :options="regionOptions"
        status="error"
        placeholder="error"
        style="width: 180px"
      />
      <YpCascader
        :options="regionOptions"
        status="warning"
        placeholder="warning"
        style="width: 180px"
      />
      <YpCascader
        :options="regionOptions"
        status="success"
        placeholder="success"
        style="width: 180px"
      />
      <YpCascader
        :options="regionOptions"
        borderless
        placeholder="borderless"
        style="width: 180px"
      />
    </div>
    <YpCascader
      :options="regionOptions"
      loading
      placeholder="加载中"
      style="width: 200px"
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
}
</style>`,
  vue2: `<script>
import { Cascader, RadioButton, RadioGroup } from 'yp-ui'
import { regionOptions } from './options'

export default {
  data() {
    return {
    size: 'medium')
const path = ref<Array<string | number>>(['zhejiang', 'hangzhou', 'xihu'],
    }
  },
}
</script>

<template>
  <div class="demo-col">
    <yp-radio-group v-model="size" option-type="button" size="sm">
      <yp-radio-button value="small">small</yp-radio-button>
      <yp-radio-button value="medium">medium</yp-radio-button>
      <yp-radio-button value="large">large</yp-radio-button>
    </yp-radio-group>
    <div class="demo-row">
      <yp-cascader
        v-model="path"
        :options="regionOptions"
        :size="size"
        placeholder="默认"
        style="width: 200px"
      />
      <yp-cascader
        :options="regionOptions"
        :size="size"
        disabled
        placeholder="禁用"
        style="width: 200px"
      />
      <yp-cascader
        :options="regionOptions"
        :size="size"
        :show-arrow="false"
        placeholder="无箭头"
        style="width: 200px"
      />
    </div>
    <div class="demo-row">
      <yp-cascader
        :options="regionOptions"
        status="error"
        placeholder="error"
        style="width: 180px"
      />
      <yp-cascader
        :options="regionOptions"
        status="warning"
        placeholder="warning"
        style="width: 180px"
      />
      <yp-cascader
        :options="regionOptions"
        status="success"
        placeholder="success"
        style="width: 180px"
      />
      <yp-cascader
        :options="regionOptions"
        borderless
        placeholder="borderless"
        style="width: 180px"
      />
    </div>
    <yp-cascader
      :options="regionOptions"
      loading
      placeholder="加载中"
      style="width: 200px"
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
}
</style>`,
  react: `import { useState } from 'react'
import { Cascader, RadioButton, RadioGroup } from 'yp-react'

export function Demo() {
  const [size, setSize] = useState('medium')
const path = ref<Array<string | number>>(['zhejiang', 'hangzhou', 'xihu'])
  return (
    <>
      <div className="demo-col">
          <RadioGroup value={size} onChange={setsize} optionType="button" size="sm">
            <RadioButton value="small">small</RadioButton>
            <RadioButton value="medium">medium</RadioButton>
            <RadioButton value="large">large</RadioButton>
          </RadioGroup>
          <div className="demo-row">
            <Cascader
              value={path} onChange={setpath}
              options={regionOptions}
              size={size}
              placeholder="默认"
              style={{ width: 200 }} />
            <Cascader
              options={regionOptions}
              size={size}
              disabled
              placeholder="禁用"
              style={{ width: 200 }} />
            <Cascader
              options={regionOptions}
              size={size}
              showArrow={false}
              placeholder="无箭头"
              style={{ width: 200 }} />
          </div>
          <div className="demo-row">
            <Cascader
              options={regionOptions}
              status="error"
              placeholder="error"
              style={{ width: 180 }} />
            <Cascader
              options={regionOptions}
              status="warning"
              placeholder="warning"
              style={{ width: 180 }} />
            <Cascader
              options={regionOptions}
              status="success"
              placeholder="success"
              style={{ width: 180 }} />
            <Cascader
              options={regionOptions}
              borderless
              placeholder="borderless"
              style={{ width: 180 }} />
          </div>
          <Cascader
            options={regionOptions}
            loading
            placeholder="加载中"
            style={{ width: 200 }} />
        </div>
    </>
  )
}`,
};
