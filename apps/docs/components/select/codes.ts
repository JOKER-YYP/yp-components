import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Select } from 'yp-plus'

const value = ref(null)
const options = [ { value: 'song0', label: "Everybody's Got Something to Hide Except Me and My Monkey", disabled: true }, { value: 'song1', label: 'Drive My Car' }, { value: 'song2', label: 'Norwegian Wood' }, { value: 'song3', label: "You Won't See", disabled: true }, { value: 'song4', label: 'Nowhere Man' }, { value: 'song5', label: 'Think For Yourself' }, { value: 'song6', label: 'The Word' }, { value: 'song7', label: 'Michelle', disabled: true }, { value: 'song8', label: 'What goes on' }, { value: 'song9', label: 'Girl' },
]
</script>

<template>
  <YpSelect
    v-model="value"
    :options="options"
    placeholder="请选择"
    style="width: 320px"
  />
</template>`,
  vue2: `<script>
import { ref } from 'vue'
import { Select } from 'yp-ui'

const value = ref(null)
const options = [ { value: 'song0', label: "Everybody's Got Something to Hide Except Me and My Monkey", disabled: true }, { value: 'song1', label: 'Drive My Car' }, { value: 'song2', label: 'Norwegian Wood' }, { value: 'song3', label: "You Won't See", disabled: true }, { value: 'song4', label: 'Nowhere Man' }, { value: 'song5', label: 'Think For Yourself' }, { value: 'song6', label: 'The Word' }, { value: 'song7', label: 'Michelle', disabled: true }, { value: 'song8', label: 'What goes on' }, { value: 'song9', label: 'Girl' },
]
</script>

<template>
  <yp-select
    v-model="value"
    :options="options"
    placeholder="请选择"
    style="width: 320px"
  />
</template>`,
  react: `import { useState } from 'react'
import { Select } from 'yp-react'

export function Demo() {
  const [value, setValue] = useState(null)
const options = [ { value: 'song0', label: "Everybody's Got Something to Hide Except Me and My Monkey", disabled: true }, { value: 'song1', label: 'Drive My Car' }, { value: 'song2', label: 'Norwegian Wood' }, { value: 'song3', label: "You Won't See", disabled: true }, { value: 'song4', label: 'Nowhere Man' }, { value: 'song5', label: 'Think For Yourself' }, { value: 'song6', label: 'The Word' }, { value: 'song7', label: 'Michelle', disabled: true }, { value: 'song8', label: 'What goes on' }, { value: 'song9', label: 'Girl' },
  ]
  return (
    <>
      <Select
          value={value} onChange={setvalue}
          options={options}
          placeholder="请选择"
          style={{ width: 320 }} />
    </>
  )
}`,
};
export const sizeCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { RadioButton, RadioGroup, Select } from 'yp-plus'

const size = ref('medium')
const value = ref(null)
const options = [ { value: 'song1', label: 'Drive My Car' }, { value: 'song2', label: 'Norwegian Wood' }, { value: 'song4', label: 'Nowhere Man' }, ]
</script>

<template>
  <div class="demo-col">
    <YpRadioGroup v-model="size" option-type="button" size="sm">
      <YpRadioButton value="small">small</YpRadioButton>
      <YpRadioButton value="medium">medium</YpRadioButton>
      <YpRadioButton value="large">large</YpRadioButton>
    </YpRadioGroup>
    <YpSelect
      v-model="value"
      :options="options"
      :size="size"
      placeholder="选择尺寸"
      style="width: 280px"
    />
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
import { RadioButton, RadioGroup, Select } from 'yp-ui'

const size = ref('medium')
const value = ref(null)
const options = [ { value: 'song1', label: 'Drive My Car' }, { value: 'song2', label: 'Norwegian Wood' }, { value: 'song4', label: 'Nowhere Man' }, ]
</script>

<template>
  <div class="demo-col">
    <yp-radio-group v-model="size" option-type="button" size="sm">
      <yp-radio-button value="small">small</yp-radio-button>
      <yp-radio-button value="medium">medium</yp-radio-button>
      <yp-radio-button value="large">large</yp-radio-button>
    </yp-radio-group>
    <yp-select
      v-model="value"
      :options="options"
      :size="size"
      placeholder="选择尺寸"
      style="width: 280px"
    />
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
import { RadioButton, RadioGroup, Select } from 'yp-react'

export function Demo() {
  const [size, setSize] = useState('medium')
const [value, setValue] = useState(null)
const options = [ { value: 'song1', label: 'Drive My Car' }, { value: 'song2', label: 'Norwegian Wood' }, { value: 'song4', label: 'Nowhere Man' }, ]
  return (
    <>
      <div className="demo-col">
          <RadioGroup value={size} onChange={setsize} optionType="button" size="sm">
            <RadioButton value="small">small</RadioButton>
            <RadioButton value="medium">medium</RadioButton>
            <RadioButton value="large">large</RadioButton>
          </RadioGroup>
          <Select
            value={value} onChange={setvalue}
            options={options}
            size={size}
            placeholder="选择尺寸"
            style={{ width: 280 }} />
        </div>
    </>
  )
}`,
};
export const multipleCodes: DemoCodes = {
  vue3: `<script setup>
import { Select } from 'yp-plus'

const value = ref<Array<string | number>>(['song4'])
const options = [ { value: 'song0', label: "Everybody's Got Something to Hide Except Me and My Monkey", disabled: true }, { value: 'song1', label: 'Drive My Car' }, { value: 'song2', label: 'Norwegian Wood' }, { value: 'song3', label: "You Won't See", disabled: true }, { value: 'song4', label: 'Nowhere Man' }, { value: 'song5', label: 'Think For Yourself' }, { value: 'song6', label: 'The Word' }, { value: 'song7', label: 'Michelle', disabled: true }, ]
</script>

<template>
  <YpSelect
    v-model="value"
    :options="options"
    multiple
    placeholder="多选"
    style="width: 100%; max-width: 420px"
  />
</template>`,
  vue2: `<script>
import { Select } from 'yp-ui'

const value = ref<Array<string | number>>(['song4'])
const options = [ { value: 'song0', label: "Everybody's Got Something to Hide Except Me and My Monkey", disabled: true }, { value: 'song1', label: 'Drive My Car' }, { value: 'song2', label: 'Norwegian Wood' }, { value: 'song3', label: "You Won't See", disabled: true }, { value: 'song4', label: 'Nowhere Man' }, { value: 'song5', label: 'Think For Yourself' }, { value: 'song6', label: 'The Word' }, { value: 'song7', label: 'Michelle', disabled: true }, ]
</script>

<template>
  <yp-select
    v-model="value"
    :options="options"
    multiple
    placeholder="多选"
    style="width: 100%; max-width: 420px"
  />
</template>`,
  react: `import { Select } from 'yp-react'

export function Demo() {
  const value = ref<Array<string | number>>(['song4'])
const options = [ { value: 'song0', label: "Everybody's Got Something to Hide Except Me and My Monkey", disabled: true }, { value: 'song1', label: 'Drive My Car' }, { value: 'song2', label: 'Norwegian Wood' }, { value: 'song3', label: "You Won't See", disabled: true }, { value: 'song4', label: 'Nowhere Man' }, { value: 'song5', label: 'Think For Yourself' }, { value: 'song6', label: 'The Word' }, { value: 'song7', label: 'Michelle', disabled: true }, ]
  return (
    <>
      <Select
          value={value} onChange={setvalue}
          options={options}
          multiple
          placeholder="多选"
          style={{ width: 420 }} />
    </>
  )
}`,
};
export const filterableCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Select } from 'yp-plus'

const single = ref(null)
const multi = ref<Array<string | number> | null>(null)
const options = [ { value: 'song1', label: 'Drive My Car' }, { value: 'song2', label: 'Norwegian Wood' }, { value: 'song3', label: "You Won't See" }, { value: 'song4', label: 'Nowhere Man' }, { value: 'song5', label: 'Think For Yourself' }, { value: 'song6', label: 'The Word' }, { value: 'song7', label: 'Michelle' }, { value: 'song8', label: 'What goes on' }, { value: 'song9', label: 'Girl' }, { value: 'song11', label: 'In My Life' }, ]
</script>

<template>
  <div class="demo-col">
    <div class="demo-item">
      <span class="demo-label">单选过滤</span>
      <YpSelect
        v-model="single"
        :options="options"
        filterable
        clearable
        placeholder="输入关键字过滤"
        style="width: 320px"
      />
    </div>
    <div class="demo-item">
      <span class="demo-label">多选过滤</span>
      <YpSelect
        v-model="multi"
        :options="options"
        multiple
        filterable
        clearable
        placeholder="输入关键字过滤"
        style="width: 100%; max-width: 420px"
      />
    </div>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 20px;
  align-items: flex-start;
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
import { ref } from 'vue'
import { Select } from 'yp-ui'

const single = ref(null)
const multi = ref<Array<string | number> | null>(null)
const options = [ { value: 'song1', label: 'Drive My Car' }, { value: 'song2', label: 'Norwegian Wood' }, { value: 'song3', label: "You Won't See" }, { value: 'song4', label: 'Nowhere Man' }, { value: 'song5', label: 'Think For Yourself' }, { value: 'song6', label: 'The Word' }, { value: 'song7', label: 'Michelle' }, { value: 'song8', label: 'What goes on' }, { value: 'song9', label: 'Girl' }, { value: 'song11', label: 'In My Life' }, ]
</script>

<template>
  <div class="demo-col">
    <div class="demo-item">
      <span class="demo-label">单选过滤</span>
      <yp-select
        v-model="single"
        :options="options"
        filterable
        clearable
        placeholder="输入关键字过滤"
        style="width: 320px"
      />
    </div>
    <div class="demo-item">
      <span class="demo-label">多选过滤</span>
      <yp-select
        v-model="multi"
        :options="options"
        multiple
        filterable
        clearable
        placeholder="输入关键字过滤"
        style="width: 100%; max-width: 420px"
      />
    </div>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 20px;
  align-items: flex-start;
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
  react: `import { useState } from 'react'
import { Select } from 'yp-react'

export function Demo() {
  const [single, setSingle] = useState(null)
const multi = ref<Array<string | number> | null>(null)
const options = [ { value: 'song1', label: 'Drive My Car' }, { value: 'song2', label: 'Norwegian Wood' }, { value: 'song3', label: "You Won't See" }, { value: 'song4', label: 'Nowhere Man' }, { value: 'song5', label: 'Think For Yourself' }, { value: 'song6', label: 'The Word' }, { value: 'song7', label: 'Michelle' }, { value: 'song8', label: 'What goes on' }, { value: 'song9', label: 'Girl' }, { value: 'song11', label: 'In My Life' }, ]
  return (
    <>
      <div className="demo-col">
          <div className="demo-item">
            <span className="demo-label">单选过滤</span>
            <Select
              value={single} onChange={setsingle}
              options={options}
              filterable
              clearable
              placeholder="输入关键字过滤"
              style={{ width: 320 }} />
          </div>
          <div className="demo-item">
            <span className="demo-label">多选过滤</span>
            <Select
              value={multi} onChange={setmulti}
              options={options}
              multiple
              filterable
              clearable
              placeholder="输入关键字过滤"
              style={{ width: 420 }} />
          </div>
        </div>
    </>
  )
}`,
};
export const tagCodes: DemoCodes = {
  vue3: `<script setup>
import { Select } from 'yp-plus'

const value = ref<Array<string | number>>([])
const options = [ { value: 'song1', label: 'Drive My Car' }, { value: 'song2', label: 'Norwegian Wood' }, { value: 'song4', label: 'Nowhere Man' }, { value: 'song5', label: 'Think For Yourself' }, ]
</script>

<template>
  <div class="demo-col">
    <p class="demo-note">
      <code>tag</code>：可过滤并创建新选项（亦可用 <code>allow-create</code>）。
    </p>
    <YpSelect
      v-model="value"
      :options="options"
      multiple
      filterable
      tag
      clearable
      placeholder="输入后回车或点选创建"
      style="width: 100%; max-width: 420px"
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
import { Select } from 'yp-ui'

const value = ref<Array<string | number>>([])
const options = [ { value: 'song1', label: 'Drive My Car' }, { value: 'song2', label: 'Norwegian Wood' }, { value: 'song4', label: 'Nowhere Man' }, { value: 'song5', label: 'Think For Yourself' }, ]
</script>

<template>
  <div class="demo-col">
    <p class="demo-note">
      <code>tag</code>：可过滤并创建新选项（亦可用 <code>allow-create</code>）。
    </p>
    <yp-select
      v-model="value"
      :options="options"
      multiple
      filterable
      tag
      clearable
      placeholder="输入后回车或点选创建"
      style="width: 100%; max-width: 420px"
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
  react: `import { Select } from 'yp-react'

export function Demo() {
  const value = ref<Array<string | number>>([])
const options = [ { value: 'song1', label: 'Drive My Car' }, { value: 'song2', label: 'Norwegian Wood' }, { value: 'song4', label: 'Nowhere Man' }, { value: 'song5', label: 'Think For Yourself' }, ]
  return (
    <>
      <div className="demo-col">
          <p className="demo-note">
            <code>tag</code>：可过滤并创建新选项（亦可用 <code>allow-create</code>）。
          </p>
          <Select
            value={value} onChange={setvalue}
            options={options}
            multiple
            filterable
            tag
            clearable
            placeholder="输入后回车或点选创建"
            style={{ width: 420 }} />
        </div>
    </>
  )
}`,
};
export const clearableCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Select } from 'yp-plus'

const value = ref('song1')
const multi = ref<Array<string | number>>(['song1', 'song2'])
const options = [ { value: 'song1', label: 'Drive My Car' }, { value: 'song2', label: 'Norwegian Wood' }, { value: 'song4', label: 'Nowhere Man' }, ]
</script>

<template>
  <div class="demo-row">
    <YpSelect
      v-model="value"
      :options="options"
      clearable
      placeholder="可清空"
      style="width: 240px"
    />
    <YpSelect
      v-model="multi"
      :options="options"
      multiple
      clearable
      placeholder="多选可清空"
      style="width: 280px"
    />
  </div>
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
import { Select } from 'yp-ui'

const value = ref('song1')
const multi = ref<Array<string | number>>(['song1', 'song2'])
const options = [ { value: 'song1', label: 'Drive My Car' }, { value: 'song2', label: 'Norwegian Wood' }, { value: 'song4', label: 'Nowhere Man' }, ]
</script>

<template>
  <div class="demo-row">
    <yp-select
      v-model="value"
      :options="options"
      clearable
      placeholder="可清空"
      style="width: 240px"
    />
    <yp-select
      v-model="multi"
      :options="options"
      multiple
      clearable
      placeholder="多选可清空"
      style="width: 280px"
    />
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
</style>`,
  react: `import { useState } from 'react'
import { Select } from 'yp-react'

export function Demo() {
  const [value, setValue] = useState('song1')
const multi = ref<Array<string | number>>(['song1', 'song2'])
const options = [ { value: 'song1', label: 'Drive My Car' }, { value: 'song2', label: 'Norwegian Wood' }, { value: 'song4', label: 'Nowhere Man' }, ]
  return (
    <>
      <div className="demo-row">
          <Select
            value={value} onChange={setvalue}
            options={options}
            clearable
            placeholder="可清空"
            style={{ width: 240 }} />
          <Select
            value={multi} onChange={setmulti}
            options={options}
            multiple
            clearable
            placeholder="多选可清空"
            style={{ width: 280 }} />
        </div>
    </>
  )
}`,
};
export const remoteCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Select } from 'yp-plus'

const value = ref(null)
const multi = ref<Array<string | number>>([])
const loading = ref(false)
const options = ref([])
const ALL = [ { value: 'vue', label: 'Vue' }, { value: 'react', label: 'React' }, { value: 'angular', label: 'Angular' }, { value: 'svelte', label: 'Svelte' }, { value: 'solid', label: 'Solid' }, { value: 'qwik', label: 'Qwik' }, { value: 'naive', label: 'Naive UI' }, { value: 'antd', label: 'Ant Design' },
]
let timer: ReturnType<typeof setTimeout> | undefined
function remoteMethod(query: string) { loading.value = true
clearTimeout(timer)
timer = setTimeout(() => { const q = query.trim().toLowerCase()
options.value = q ? ALL.filter((o) => o.label.toLowerCase().includes(q)) : [...ALL]
loading.value = false }, 400)
}
</script>

<template>
  <div class="demo-col">
    <div class="demo-item">
      <span class="demo-label">远程单选</span>
      <YpSelect
        v-model="value"
        :options="options"
        filterable
        remote
        :remote-method="remoteMethod"
        :loading="loading"
        clearable
        placeholder="输入框架名搜索"
        no-match-text="未找到匹配框架"
        style="width: 320px"
        @visible-change="(v) => v && remoteMethod('')"
      />
    </div>
    <div class="demo-item">
      <span class="demo-label">远程多选</span>
      <YpSelect
        v-model="multi"
        :options="options"
        multiple
        filterable
        remote
        :remote-method="remoteMethod"
        :loading="loading"
        clearable
        placeholder="远程多选"
        style="width: 100%; max-width: 420px"
        @visible-change="(v) => v && remoteMethod('')"
      />
    </div>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 20px;
  align-items: flex-start;
}
.demo-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
}
.demo-label {
  font-size: 13px;
  color: var(--yp-color-text-secondary, #666);
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Select } from 'yp-ui'

const value = ref(null)
const multi = ref<Array<string | number>>([])
const loading = ref(false)
const options = ref([])
const ALL = [ { value: 'vue', label: 'Vue' }, { value: 'react', label: 'React' }, { value: 'angular', label: 'Angular' }, { value: 'svelte', label: 'Svelte' }, { value: 'solid', label: 'Solid' }, { value: 'qwik', label: 'Qwik' }, { value: 'naive', label: 'Naive UI' }, { value: 'antd', label: 'Ant Design' },
]
let timer: ReturnType<typeof setTimeout> | undefined
function remoteMethod(query: string) { loading.value = true
clearTimeout(timer)
timer = setTimeout(() => { const q = query.trim().toLowerCase()
options.value = q ? ALL.filter((o) => o.label.toLowerCase().includes(q)) : [...ALL]
loading.value = false }, 400)
}
</script>

<template>
  <div class="demo-col">
    <div class="demo-item">
      <span class="demo-label">远程单选</span>
      <yp-select
        v-model="value"
        :options="options"
        filterable
        remote
        :remote-method="remoteMethod"
        :loading="loading"
        clearable
        placeholder="输入框架名搜索"
        no-match-text="未找到匹配框架"
        style="width: 320px"
        @visible-change="(v) => v && remoteMethod('')"
      />
    </div>
    <div class="demo-item">
      <span class="demo-label">远程多选</span>
      <yp-select
        v-model="multi"
        :options="options"
        multiple
        filterable
        remote
        :remote-method="remoteMethod"
        :loading="loading"
        clearable
        placeholder="远程多选"
        style="width: 100%; max-width: 420px"
        @visible-change="(v) => v && remoteMethod('')"
      />
    </div>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 20px;
  align-items: flex-start;
}
.demo-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
}
.demo-label {
  font-size: 13px;
  color: var(--yp-color-text-secondary, #666);
}
</style>`,
  react: `import { useState } from 'react'
import { Select } from 'yp-react'

export function Demo() {
  const [value, setValue] = useState(null)
const [loading, setLoading] = useState(false)
const [options, setOptions] = useState([])
const multi = ref<Array<string | number>>([])
const ALL = [ { value: 'vue', label: 'Vue' }, { value: 'react', label: 'React' }, { value: 'angular', label: 'Angular' }, { value: 'svelte', label: 'Svelte' }, { value: 'solid', label: 'Solid' }, { value: 'qwik', label: 'Qwik' }, { value: 'naive', label: 'Naive UI' }, { value: 'antd', label: 'Ant Design' },
  ]
let timer: ReturnType<typeof setTimeout> | undefined
function remoteMethod(query: string) { loading.value = true
clearTimeout(timer)
timer = setTimeout(() => { const q = query.trim().toLowerCase()
options.value = q ? ALL.filter((o) => o.label.toLowerCase().includes(q)) : [...ALL]
loading.value = false }, 400)
  }
return (
    <>
      <div className="demo-col">
          <div className="demo-item">
            <span className="demo-label">远程单选</span>
            <Select
              value={value} onChange={setvalue}
              options={options}
              filterable
              remote
              remoteMethod={remoteMethod}
              loading={loading}
              clearable
              placeholder="输入框架名搜索"
              noMatchText="未找到匹配框架"
              style={{ width: 320 }}
              @visible-change="(v) => v && remoteMethod('')"
            />
          </div>
          <div className="demo-item">
            <span className="demo-label">远程多选</span>
            <Select
              value={multi} onChange={setmulti}
              options={options}
              multiple
              filterable
              remote
              remoteMethod={remoteMethod}
              loading={loading}
              clearable
              placeholder="远程多选"
              style={{ width: 420 }}
              @visible-change="(v) => v && remoteMethod('')"
            />
          </div>
        </div>
    </>
  )
}`,
};
export const maxTagCodes: DemoCodes = {
  vue3: `<script setup>
import { Select } from 'yp-plus'

const value = ref<Array<string | number>>(['song1', 'song2', 'song4', 'song5', 'song6'])
const options = [ { value: 'song1', label: 'Drive My Car' }, { value: 'song2', label: 'Norwegian Wood' }, { value: 'song4', label: 'Nowhere Man' }, { value: 'song5', label: 'Think For Yourself' }, { value: 'song6', label: 'The Word' }, { value: 'song7', label: 'Michelle' }, { value: 'song9', label: 'Girl' }, ]
</script>

<template>
  <div class="demo-col">
    <div class="demo-item">
      <span class="demo-label">max-tag-count = 2</span>
      <YpSelect
        v-model="value"
        :options="options"
        multiple
        :max-tag-count="2"
        clearable
        style="width: 100%; max-width: 420px"
      />
    </div>
    <div class="demo-item">
      <span class="demo-label">collapse-tags（折叠为 +N）</span>
      <YpSelect
        v-model="value"
        :options="options"
        multiple
        collapse-tags
        clearable
        style="width: 100%; max-width: 420px"
      />
    </div>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 20px;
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
import { Select } from 'yp-ui'

const value = ref<Array<string | number>>(['song1', 'song2', 'song4', 'song5', 'song6'])
const options = [ { value: 'song1', label: 'Drive My Car' }, { value: 'song2', label: 'Norwegian Wood' }, { value: 'song4', label: 'Nowhere Man' }, { value: 'song5', label: 'Think For Yourself' }, { value: 'song6', label: 'The Word' }, { value: 'song7', label: 'Michelle' }, { value: 'song9', label: 'Girl' }, ]
</script>

<template>
  <div class="demo-col">
    <div class="demo-item">
      <span class="demo-label">max-tag-count = 2</span>
      <yp-select
        v-model="value"
        :options="options"
        multiple
        :max-tag-count="2"
        clearable
        style="width: 100%; max-width: 420px"
      />
    </div>
    <div class="demo-item">
      <span class="demo-label">collapse-tags（折叠为 +N）</span>
      <yp-select
        v-model="value"
        :options="options"
        multiple
        collapse-tags
        clearable
        style="width: 100%; max-width: 420px"
      />
    </div>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 20px;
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
  react: `import { Select } from 'yp-react'

export function Demo() {
  const value = ref<Array<string | number>>(['song1', 'song2', 'song4', 'song5', 'song6'])
const options = [ { value: 'song1', label: 'Drive My Car' }, { value: 'song2', label: 'Norwegian Wood' }, { value: 'song4', label: 'Nowhere Man' }, { value: 'song5', label: 'Think For Yourself' }, { value: 'song6', label: 'The Word' }, { value: 'song7', label: 'Michelle' }, { value: 'song9', label: 'Girl' }, ]
  return (
    <>
      <div className="demo-col">
          <div className="demo-item">
            <span className="demo-label">max-tag-count = 2</span>
            <Select
              value={value} onChange={setvalue}
              options={options}
              multiple
              maxTagCount={2}
              clearable
              style={{ width: 420 }} />
          </div>
          <div className="demo-item">
            <span className="demo-label">collapse-tags（折叠为 +N）</span>
            <Select
              value={value} onChange={setvalue}
              options={options}
              multiple
              collapse-tags
              clearable
              style={{ width: 420 }} />
          </div>
        </div>
    </>
  )
}`,
};
export const groupCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Select } from 'yp-plus'

const value = ref(null)
const options = [ { type: 'group', label: 'Rubber Soul', key: 'Rubber Soul', children: [ { label: 'Drive My Car', value: 'song1' }, { label: 'Norwegian Wood', value: 'song2' }, { label: 'Nowhere Man', value: 'song4' }, { label: 'Michelle', value: 'song7', disabled: true }, { label: 'In My Life', value: 'song11' }, ], }, { type: 'group', label: 'Let It Be', key: 'Let It Be', children: [ { label: 'Two Of Us', value: 'Two Of Us' }, { label: 'Across The Universe', value: 'Across The Universe' }, { label: 'Let It Be', value: 'Let It Be' }, { label: 'Get Back', value: 'Get Back' }, ], }, ]
</script>

<template>
  <YpSelect
    v-model="value"
    :options="options"
    filterable
    clearable
    placeholder="按分组选择"
    style="width: 320px"
  />
</template>`,
  vue2: `<script>
import { ref } from 'vue'
import { Select } from 'yp-ui'

const value = ref(null)
const options = [ { type: 'group', label: 'Rubber Soul', key: 'Rubber Soul', children: [ { label: 'Drive My Car', value: 'song1' }, { label: 'Norwegian Wood', value: 'song2' }, { label: 'Nowhere Man', value: 'song4' }, { label: 'Michelle', value: 'song7', disabled: true }, { label: 'In My Life', value: 'song11' }, ], }, { type: 'group', label: 'Let It Be', key: 'Let It Be', children: [ { label: 'Two Of Us', value: 'Two Of Us' }, { label: 'Across The Universe', value: 'Across The Universe' }, { label: 'Let It Be', value: 'Let It Be' }, { label: 'Get Back', value: 'Get Back' }, ], }, ]
</script>

<template>
  <yp-select
    v-model="value"
    :options="options"
    filterable
    clearable
    placeholder="按分组选择"
    style="width: 320px"
  />
</template>`,
  react: `import { useState } from 'react'
import { Select } from 'yp-react'

export function Demo() {
  const [value, setValue] = useState(null)
const options = [ { type: 'group', label: 'Rubber Soul', key: 'Rubber Soul', children: [ { label: 'Drive My Car', value: 'song1' }, { label: 'Norwegian Wood', value: 'song2' }, { label: 'Nowhere Man', value: 'song4' }, { label: 'Michelle', value: 'song7', disabled: true }, { label: 'In My Life', value: 'song11' }, ], }, { type: 'group', label: 'Let It Be', key: 'Let It Be', children: [ { label: 'Two Of Us', value: 'Two Of Us' }, { label: 'Across The Universe', value: 'Across The Universe' }, { label: 'Let It Be', value: 'Let It Be' }, { label: 'Get Back', value: 'Get Back' }, ], }, ]
  return (
    <>
      <Select
          value={value} onChange={setvalue}
          options={options}
          filterable
          clearable
          placeholder="按分组选择"
          style={{ width: 320 }} />
    </>
  )
}`,
};
export const customFieldCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Select } from 'yp-plus'

const value = ref(null)
const options = [ { type: 'group', whateverLabel: 'Rubber Soul', key: 'Rubber Soul', whateverChildren: [ { whateverLabel: 'Drive My Car', whateverValue: 'song1' }, { whateverLabel: 'Norwegian Wood', whateverValue: 'song2' }, { whateverLabel: 'Nowhere Man', whateverValue: 'song4' }, ], }, { type: 'group', whateverLabel: 'Let It Be', key: 'Let It Be', whateverChildren: [ { whateverLabel: 'Let It Be', whateverValue: 'Let It Be' }, { whateverLabel: 'Get Back', whateverValue: 'Get Back' }, ], }, ]
</script>

<template>
  <div class="demo-col">
    <p class="demo-note">
      <code>label-field</code> / <code>value-field</code> /
      <code>children-field</code> （也可用 <code>fieldNames</code> /
      <code>keys</code>）。
    </p>
    <YpSelect
      v-model="value"
      :options="options"
      label-field="whateverLabel"
      value-field="whateverValue"
      children-field="whateverChildren"
      filterable
      clearable
      placeholder="自定义字段"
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
import { ref } from 'vue'
import { Select } from 'yp-ui'

const value = ref(null)
const options = [ { type: 'group', whateverLabel: 'Rubber Soul', key: 'Rubber Soul', whateverChildren: [ { whateverLabel: 'Drive My Car', whateverValue: 'song1' }, { whateverLabel: 'Norwegian Wood', whateverValue: 'song2' }, { whateverLabel: 'Nowhere Man', whateverValue: 'song4' }, ], }, { type: 'group', whateverLabel: 'Let It Be', key: 'Let It Be', whateverChildren: [ { whateverLabel: 'Let It Be', whateverValue: 'Let It Be' }, { whateverLabel: 'Get Back', whateverValue: 'Get Back' }, ], }, ]
</script>

<template>
  <div class="demo-col">
    <p class="demo-note">
      <code>label-field</code> / <code>value-field</code> /
      <code>children-field</code> （也可用 <code>fieldNames</code> /
      <code>keys</code>）。
    </p>
    <yp-select
      v-model="value"
      :options="options"
      label-field="whateverLabel"
      value-field="whateverValue"
      children-field="whateverChildren"
      filterable
      clearable
      placeholder="自定义字段"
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
  react: `import { useState } from 'react'
import { Select } from 'yp-react'

export function Demo() {
  const [value, setValue] = useState(null)
const options = [ { type: 'group', whateverLabel: 'Rubber Soul', key: 'Rubber Soul', whateverChildren: [ { whateverLabel: 'Drive My Car', whateverValue: 'song1' }, { whateverLabel: 'Norwegian Wood', whateverValue: 'song2' }, { whateverLabel: 'Nowhere Man', whateverValue: 'song4' }, ], }, { type: 'group', whateverLabel: 'Let It Be', key: 'Let It Be', whateverChildren: [ { whateverLabel: 'Let It Be', whateverValue: 'Let It Be' }, { whateverLabel: 'Get Back', whateverValue: 'Get Back' }, ], }, ]
  return (
    <>
      <div className="demo-col">
          <p className="demo-note">
            <code>label-field</code> / <code>value-field</code> /
            <code>children-field</code> （也可用 <code>fieldNames</code> /
            <code>keys</code>）。
          </p>
          <Select
            value={value} onChange={setvalue}
            options={options}
            labelField="whateverLabel"
            valueField="whateverValue"
            childrenField="whateverChildren"
            filterable
            clearable
            placeholder="自定义字段"
            style={{ width: 320 }} />
        </div>
    </>
  )
}`,
};
export const manyCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Select } from 'yp-plus'

const value = ref(null)
const options = Array.from({ length: 1000 }, (_, i) => ({ value: \`opt-\${i}\`, label: \`Option \${i}\`, }))
</script>

<template>
  <div class="demo-col">
    <p class="demo-note">
      大量选项时可配合 <code>filterable</code> 与 <code>max-height</code>
    </p>
    <YpSelect
      v-model="value"
      :options="options"
      filterable
      clearable
      :max-height="256"
      placeholder="从 1000 项中搜索"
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
import { Select } from 'yp-ui'

export default {
  data() {
    return {
    value: null)
const options = Array.from({ length: 1000 }, (_, i) => ({ value: \`opt-\${i}\`, label: \`Option \${i}\`, }),
    }
  },
}
</script>

<template>
  <div class="demo-col">
    <p class="demo-note">
      大量选项时可配合 <code>filterable</code> 与 <code>max-height</code>
    </p>
    <yp-select
      v-model="value"
      :options="options"
      filterable
      clearable
      :max-height="256"
      placeholder="从 1000 项中搜索"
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
  react: `import { useState } from 'react'
import { Select } from 'yp-react'

export function Demo() {
  const [value, setValue] = useState(null)
const options = Array.from({ length: 1000 }, (_, i) => ({ value: \`opt-\${i}\`, label: \`Option \${i}\`, }))
  return (
    <>
      <div className="demo-col">
          <p className="demo-note">
            大量选项时可配合 <code>filterable</code> 与 <code>max-height</code>
          </p>
          <Select
            value={value} onChange={setvalue}
            options={options}
            filterable
            clearable
            maxHeight={256}
            placeholder="从 1000 项中搜索"
            style={{ width: 320 }} />
        </div>
    </>
  )
}`,
};
export const eventsCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Select } from 'yp-plus'

const value = ref(null)
const logs = ref([])
const options = [ { value: 'song1', label: 'Drive My Car' }, { value: 'song2', label: 'Norwegian Wood' }, { value: 'song4', label: 'Nowhere Man' }, ]
function push(msg: string) { logs.value = [\`\${new Date().toLocaleTimeString()} \${msg}\`, ...logs.value].slice(0, 8) }
</script>

<template>
  <div class="demo-col">
    <YpSelect
      v-model="value"
      :options="options"
      filterable
      clearable
      placeholder="触发事件"
      style="width: 280px"
      @change="(v) => push(\`change: \${JSON.stringify(v)}\`)"
      @search="(q) => push(\`search: \${q}\`)"
      @clear="() => push('clear')"
      @visible-change="(v) => push(\`visible-change: \${v}\`)"
      @focus="() => push('focus')"
      @blur="() => push('blur')"
    />
    <ul class="demo-log">
      <li v-for="(line, i) in logs" :key="i">{{ line }}</li>
      <li v-if="!logs.length" class="is-empty">操作选择器查看事件日志</li>
    </ul>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
  width: 100%;
}
.demo-log {
  margin: 0;
  padding: 12px;
  width: 100%;
  max-width: 480px;
  list-style: none;
  font-size: 12px;
  line-height: 1.6;
  color: var(--yp-color-text-secondary, #666);
  background: var(--yp-color-fill-secondary, #f5f5f5);
  border-radius: 8px;
  box-sizing: border-box;
}
.demo-log .is-empty {
  color: var(--yp-color-text-placeholder, #999);
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Select } from 'yp-ui'

const value = ref(null)
const logs = ref([])
const options = [ { value: 'song1', label: 'Drive My Car' }, { value: 'song2', label: 'Norwegian Wood' }, { value: 'song4', label: 'Nowhere Man' }, ]
function push(msg: string) { logs.value = [\`\${new Date().toLocaleTimeString()} \${msg}\`, ...logs.value].slice(0, 8) }
</script>

<template>
  <div class="demo-col">
    <yp-select
      v-model="value"
      :options="options"
      filterable
      clearable
      placeholder="触发事件"
      style="width: 280px"
      @change="(v) => push(\`change: \${JSON.stringify(v)}\`)"
      @search="(q) => push(\`search: \${q}\`)"
      @clear="() => push('clear')"
      @visible-change="(v) => push(\`visible-change: \${v}\`)"
      @focus="() => push('focus')"
      @blur="() => push('blur')"
    />
    <ul class="demo-log">
      <li v-for="(line, i) in logs" :key="i">{{ line }}</li>
      <li v-if="!logs.length" class="is-empty">操作选择器查看事件日志</li>
    </ul>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
  width: 100%;
}
.demo-log {
  margin: 0;
  padding: 12px;
  width: 100%;
  max-width: 480px;
  list-style: none;
  font-size: 12px;
  line-height: 1.6;
  color: var(--yp-color-text-secondary, #666);
  background: var(--yp-color-fill-secondary, #f5f5f5);
  border-radius: 8px;
  box-sizing: border-box;
}
.demo-log .is-empty {
  color: var(--yp-color-text-placeholder, #999);
}
</style>`,
  react: `import { useState } from 'react'
import { Select } from 'yp-react'

export function Demo() {
  const [value, setValue] = useState(null)
const [logs, setLogs] = useState([])
const options = [ { value: 'song1', label: 'Drive My Car' }, { value: 'song2', label: 'Norwegian Wood' }, { value: 'song4', label: 'Nowhere Man' }, ]
function push(msg: string) { logs.value = [\`\${new Date().toLocaleTimeString()} \${msg}\`, ...logs.value].slice(0, 8) }
return (
    <>
      <div className="demo-col">
          <Select
            value={value} onChange={setvalue}
            options={options}
            filterable
            clearable
            placeholder="触发事件"
            style={{ width: 280 }}
            @change="(v) => push(\`change: \${JSON.stringify(v)}\`)"
            @search="(q) => push(\`search: \${q}\`)"
            @clear="() => push('clear')"
            @visible-change="(v) => push(\`visible-change: \${v}\`)"
            @focus="() => push('focus')"
            @blur="() => push('blur')"
          />
          <ul className="demo-log">
            <li :key="i">{{ line }}</li>
            <li className="is-empty">操作选择器查看事件日志</li>
          </ul>
        </div>
    </>
  )
}`,
};
export const statusCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Select } from 'yp-plus'

const value = ref('a')
const options = [ { value: 'a', label: '选项 A' }, { value: 'b', label: '选项 B' }, { value: 'c', label: '选项 C' },
]
</script>

<template>
  <div class="demo-col">
    <div class="demo-row">
      <YpSelect
        v-model="value"
        :options="options"
        placeholder="默认"
        style="width: 180px"
      />
      <YpSelect
        :options="options"
        disabled
        placeholder="禁用"
        style="width: 180px"
      />
      <YpSelect
        :options="options"
        readonly
        :model-value="'a'"
        placeholder="只读"
        style="width: 180px"
      />
      <YpSelect
        :options="options"
        :show-arrow="false"
        placeholder="无箭头"
        style="width: 180px"
      />
    </div>
    <div class="demo-row">
      <YpSelect
        :options="options"
        status="error"
        placeholder="error"
        style="width: 180px"
      />
      <YpSelect
        :options="options"
        status="warning"
        placeholder="warning"
        style="width: 180px"
      />
      <YpSelect
        :options="options"
        status="success"
        placeholder="success"
        style="width: 180px"
      />
      <YpSelect
        :options="options"
        borderless
        placeholder="borderless"
        style="width: 180px"
      />
    </div>
    <YpSelect
      :options="options"
      loading
      placeholder="加载中"
      style="width: 180px"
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
import { ref } from 'vue'
import { Select } from 'yp-ui'

const value = ref('a')
const options = [ { value: 'a', label: '选项 A' }, { value: 'b', label: '选项 B' }, { value: 'c', label: '选项 C' },
]
</script>

<template>
  <div class="demo-col">
    <div class="demo-row">
      <yp-select
        v-model="value"
        :options="options"
        placeholder="默认"
        style="width: 180px"
      />
      <yp-select
        :options="options"
        disabled
        placeholder="禁用"
        style="width: 180px"
      />
      <yp-select
        :options="options"
        readonly
        :model-value="'a'"
        placeholder="只读"
        style="width: 180px"
      />
      <yp-select
        :options="options"
        :show-arrow="false"
        placeholder="无箭头"
        style="width: 180px"
      />
    </div>
    <div class="demo-row">
      <yp-select
        :options="options"
        status="error"
        placeholder="error"
        style="width: 180px"
      />
      <yp-select
        :options="options"
        status="warning"
        placeholder="warning"
        style="width: 180px"
      />
      <yp-select
        :options="options"
        status="success"
        placeholder="success"
        style="width: 180px"
      />
      <yp-select
        :options="options"
        borderless
        placeholder="borderless"
        style="width: 180px"
      />
    </div>
    <yp-select
      :options="options"
      loading
      placeholder="加载中"
      style="width: 180px"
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
import { Select } from 'yp-react'

export function Demo() {
  const [value, setValue] = useState('a')
const options = [ { value: 'a', label: '选项 A' }, { value: 'b', label: '选项 B' }, { value: 'c', label: '选项 C' },
  ]
  return (
    <>
      <div className="demo-col">
          <div className="demo-row">
            <Select
              value={value} onChange={setvalue}
              options={options}
              placeholder="默认"
              style={{ width: 180 }} />
            <Select
              options={options}
              disabled
              placeholder="禁用"
              style={{ width: 180 }} />
            <Select
              options={options}
              readonly
              modelValue={'a'}
              placeholder="只读"
              style={{ width: 180 }} />
            <Select
              options={options}
              showArrow={false}
              placeholder="无箭头"
              style={{ width: 180 }} />
          </div>
          <div className="demo-row">
            <Select
              options={options}
              status="error"
              placeholder="error"
              style={{ width: 180 }} />
            <Select
              options={options}
              status="warning"
              placeholder="warning"
              style={{ width: 180 }} />
            <Select
              options={options}
              status="success"
              placeholder="success"
              style={{ width: 180 }} />
            <Select
              options={options}
              borderless
              placeholder="borderless"
              style={{ width: 180 }} />
          </div>
          <Select
            options={options}
            loading
            placeholder="加载中"
            style={{ width: 180 }} />
        </div>
    </>
  )
}`,
};
