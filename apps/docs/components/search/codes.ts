import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Search } from 'yp-plus'

const q = ref('')
const result = ref('')
function onSearch(v: string) { result.value = v
}
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 12px">
    <YpSearch v-model="q" @search="onSearch" />
    <div style="font-size: 13px; color: var(--vp-c-text-2)">
      搜索词：{{ result || "（尚未搜索）" }}
    </div>
  </div>
</template>`,
  vue2: `<script>
import { ref } from 'vue'
import { Search } from 'yp-ui'

const q = ref('')
const result = ref('')
function onSearch(v: string) { result.value = v
}
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 12px">
    <yp-search v-model="q" @search="onSearch" />
    <div style="font-size: 13px; color: var(--vp-c-text-2)">
      搜索词：{{ result || "（尚未搜索）" }}
    </div>
  </div>
</template>`,
  react: `import { useState } from 'react'
import { Search } from 'yp-react'

export function Demo() {
  const [q, setQ] = useState('')
const [result, setResult] = useState('')
function onSearch(v: string) { result.value = v
  }
return (
    <>
      <div style="display: flex; flex-direction: column; gap: 12px">
          <Search value={q} onChange={setq} onSearch={onSearch} />
          <div style="font-size: 13px; color: var(--vp-c-text-2)">
            搜索词：{{ result || "（尚未搜索）" }}
          </div>
        </div>
    </>
  )
}`,
};
export const enterButtonCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Search } from 'yp-plus'

const a = ref('213')
const a2 = ref('')
const b = ref('')
const c = ref('Ant Design')
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 16px">
    <YpSearch
      v-model="a"
      :enter-button="false"
      clearable
      placeholder="左侧搜索图标"
    />
    <YpSearch
      v-model="a2"
      :enter-button="false"
      icon-placement="right"
      clearable
      placeholder="右侧搜索图标"
    />
    <YpSearch v-model="b" enter-button clearable placeholder="默认搜索按钮" />
    <YpSearch v-model="c" enter-button="Search" clearable />
  </div>
</template>`,
  vue2: `<script>
import { Search } from 'yp-ui'

export default {
  data() {
    return {
    a: '213',
    a2: '',
    b: '',
    c: 'Ant Design',
    }
  },
}
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 16px">
    <yp-search
      v-model="a"
      :enter-button="false"
      clearable
      placeholder="左侧搜索图标"
    />
    <yp-search
      v-model="a2"
      :enter-button="false"
      icon-placement="right"
      clearable
      placeholder="右侧搜索图标"
    />
    <yp-search v-model="b" enter-button clearable placeholder="默认搜索按钮" />
    <yp-search v-model="c" enter-button="Search" clearable />
  </div>
</template>`,
  react: `import { useState } from 'react'
import { Search } from 'yp-react'

export function Demo() {
  const [a, setA] = useState('213')
const [a2, setA2] = useState('')
const [b, setB] = useState('')
const [c, setC] = useState('Ant Design')
  return (
    <>
      <div style="display: flex; flex-direction: column; gap: 16px">
          <Search
            value={a} onChange={seta}
            enterButton={false}
            clearable
            placeholder="左侧搜索图标" />
          <Search
            value={a2} onChange={seta2}
            enterButton={false}
            iconPlacement="right"
            clearable
            placeholder="右侧搜索图标" />
          <Search value={b} onChange={setb} enter-button clearable placeholder="默认搜索按钮" />
          <Search value={c} onChange={setc} enterButton="Search" clearable />
        </div>
    </>
  )
}`,
};
export const loadingCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Search } from 'yp-plus'

const q = ref('')
const loading = ref(false)
function onSearch(v: string) { loading.value = true
window.setTimeout(() => { loading.value = false
q.value = v }, 1200)
}
</script>

<template>
  <YpSearch
    v-model="q"
    :loading="loading"
    clearable
    placeholder="点击搜索查看 loading"
    @search="onSearch"
  />
</template>`,
  vue2: `<script>
import { ref } from 'vue'
import { Search } from 'yp-ui'

const q = ref('')
const loading = ref(false)
function onSearch(v: string) { loading.value = true
window.setTimeout(() => { loading.value = false
q.value = v }, 1200)
}
</script>

<template>
  <yp-search
    v-model="q"
    :loading="loading"
    clearable
    placeholder="点击搜索查看 loading"
    @search="onSearch"
  />
</template>`,
  react: `import { useState } from 'react'
import { Search } from 'yp-react'

export function Demo() {
  const [q, setQ] = useState('')
const [loading, setLoading] = useState(false)
function onSearch(v: string) { loading.value = true
window.setTimeout(() => { loading.value = false
q.value = v }, 1200)
  }
return (
    <>
      <Search
          value={q} onChange={setq}
          loading={loading}
          clearable
          placeholder="点击搜索查看 loading"
          onSearch={onSearch} />
    </>
  )
}`,
};
export const sizeCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Search } from 'yp-plus'

const q = ref('')
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 12px">
    <YpSearch v-model="q" size="lg" enter-button />
    <YpSearch v-model="q" enter-button />
    <YpSearch v-model="q" size="sm" enter-button />
  </div>
</template>`,
  vue2: `<script>
import { Search } from 'yp-ui'

export default {
  data() {
    return {
    q: '',
    }
  },
}
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 12px">
    <yp-search v-model="q" size="lg" enter-button />
    <yp-search v-model="q" enter-button />
    <yp-search v-model="q" size="sm" enter-button />
  </div>
</template>`,
  react: `import { useState } from 'react'
import { Search } from 'yp-react'

export function Demo() {
  const [q, setQ] = useState('')
  return (
    <>
      <div style="display: flex; flex-direction: column; gap: 12px">
          <Search value={q} onChange={setq} size="lg" enter-button />
          <Search value={q} onChange={setq} enter-button />
          <Search value={q} onChange={setq} size="sm" enter-button />
        </div>
    </>
  )
}`,
};
export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Search } from 'yp-plus'

const q = ref('禁用内容')
const round = ref('')
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 16px">
    <YpSearch v-model="q" disabled enter-button />
    <YpSearch
      v-model="round"
      round
      clearable
      enter-button="查一下"
      placeholder="圆角搜索"
    />
    <YpSearch
      v-model="round"
      status="error"
      clearable
      :enter-button="false"
      placeholder="校验态 + 图标搜索"
    />
  </div>
</template>`,
  vue2: `<script>
import { Search } from 'yp-ui'

export default {
  data() {
    return {
    q: '禁用内容',
    round: '',
    }
  },
}
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 16px">
    <yp-search v-model="q" disabled enter-button />
    <yp-search
      v-model="round"
      round
      clearable
      enter-button="查一下"
      placeholder="圆角搜索"
    />
    <yp-search
      v-model="round"
      status="error"
      clearable
      :enter-button="false"
      placeholder="校验态 + 图标搜索"
    />
  </div>
</template>`,
  react: `import { useState } from 'react'
import { Search } from 'yp-react'

export function Demo() {
  const [q, setQ] = useState('禁用内容')
const [round, setRound] = useState('')
  return (
    <>
      <div style="display: flex; flex-direction: column; gap: 16px">
          <Search value={q} onChange={setq} disabled enter-button />
          <Search
            value={round} onChange={setround}
            round
            clearable
            enterButton="查一下"
            placeholder="圆角搜索" />
          <Search
            value={round} onChange={setround}
            status="error"
            clearable
            enterButton={false}
            placeholder="校验态 + 图标搜索" />
        </div>
    </>
  )
}`,
};
