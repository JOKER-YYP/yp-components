import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { AutoComplete } from 'yp-plus'

const text = ref('')
const options = [ { value: 'Burna Bay' }, { value: 'Berlin' }, { value: 'Beijing' }, { value: 'Barcelona' }, ]
</script>

<template>
  <YpAutoComplete v-model="text" :options="options" style="max-width: 280px" />
</template>`,
  vue2: `<script>
import { ref } from 'vue'
import { AutoComplete } from 'yp-ui'

const text = ref('')
const options = [ { value: 'Burna Bay' }, { value: 'Berlin' }, { value: 'Beijing' }, { value: 'Barcelona' }, ]
</script>

<template>
  <yp-auto-complete v-model="text" :options="options" style="max-width: 280px" />
</template>`,
  react: `import { useState } from 'react'
import { AutoComplete } from 'yp-react'

export function Demo() {
  const [text, setText] = useState('')
const options = [ { value: 'Burna Bay' }, { value: 'Berlin' }, { value: 'Beijing' }, { value: 'Barcelona' }, ]
  return (
    <>
      <AutoComplete value={text} onChange={settext} options={options} style={{ width: 280 }} />
    </>
  )
}`,
};
export const clearableCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { AutoComplete } from 'yp-plus'

const text = ref('Beijing')
const options = [ { value: 'Burna Bay' }, { value: 'Berlin' }, { value: 'Beijing' }, { value: 'Barcelona' },
]
</script>

<template>
  <YpAutoComplete
    v-model="text"
    :options="options"
    clearable
    placeholder="可清空"
    style="max-width: 280px"
  />
</template>`,
  vue2: `<script>
import { ref } from 'vue'
import { AutoComplete } from 'yp-ui'

const text = ref('Beijing')
const options = [ { value: 'Burna Bay' }, { value: 'Berlin' }, { value: 'Beijing' }, { value: 'Barcelona' },
]
</script>

<template>
  <yp-auto-complete
    v-model="text"
    :options="options"
    clearable
    placeholder="可清空"
    style="max-width: 280px"
  />
</template>`,
  react: `import { useState } from 'react'
import { AutoComplete } from 'yp-react'

export function Demo() {
  const [text, setText] = useState('Beijing')
const options = [ { value: 'Burna Bay' }, { value: 'Berlin' }, { value: 'Beijing' }, { value: 'Barcelona' },
  ]
  return (
    <>
      <AutoComplete
          value={text} onChange={settext}
          options={options}
          clearable
          placeholder="可清空"
          style={{ width: 280 }} />
    </>
  )
}`,
};
export const remoteCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { AutoComplete } from 'yp-plus'

import type { AutoCompleteOption } from 'yp-shared'
const text = ref('')
const loading = ref(false)
const all = ['Burna Bay', 'Berlin', 'Beijing', 'Barcelona', 'Boston', 'Bangkok']
function fetchSuggestions(query: string, cb: (data: AutoCompleteOption[]) => void) { loading.value = true
window.setTimeout(() => { const q = query.trim().toLowerCase() const list = all .filter((item) => !q || item.toLowerCase().includes(q)) .map((value) => ({ value })) 
loading.value = false
cb(list) }, 400)
}
</script>

<template>
  <YpAutoComplete
    v-model="text"
    :fetch-suggestions="fetchSuggestions"
    :loading="loading"
    :debounce="300"
    clearable
    placeholder="远程搜索城市"
    style="max-width: 280px"
  />
</template>`,
  vue2: `<script>
import { ref } from 'vue'
import { AutoComplete } from 'yp-ui'

import type { AutoCompleteOption } from 'yp-shared'
const text = ref('')
const loading = ref(false)
const all = ['Burna Bay', 'Berlin', 'Beijing', 'Barcelona', 'Boston', 'Bangkok']
function fetchSuggestions(query: string, cb: (data: AutoCompleteOption[]) => void) { loading.value = true
window.setTimeout(() => { const q = query.trim().toLowerCase() const list = all .filter((item) => !q || item.toLowerCase().includes(q)) .map((value) => ({ value })) 
loading.value = false
cb(list) }, 400)
}
</script>

<template>
  <yp-auto-complete
    v-model="text"
    :fetch-suggestions="fetchSuggestions"
    :loading="loading"
    :debounce="300"
    clearable
    placeholder="远程搜索城市"
    style="max-width: 280px"
  />
</template>`,
  react: `import { useState } from 'react'
import { AutoComplete } from 'yp-react'

export function Demo() {
  const [text, setText] = useState('')
const [loading, setLoading] = useState(false)
const all = ['Burna Bay', 'Berlin', 'Beijing', 'Barcelona', 'Boston', 'Bangkok']
function fetchSuggestions(query: string, cb: (data: AutoCompleteOption[]) => void) { loading.value = true
window.setTimeout(() => { const q = query.trim().toLowerCase() const list = all .filter((item) => !q || item.toLowerCase().includes(q)) .map((value) => ({ value })) 
loading.value = false
cb(list) }, 400)
  }
return (
    <>
      <AutoComplete
          value={text} onChange={settext}
          fetchSuggestions={fetchSuggestions}
          loading={loading}
          debounce={300}
          clearable
          placeholder="远程搜索城市"
          style={{ width: 280 }} />
    </>
  )
}`,
};
export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { AutoComplete } from 'yp-plus'

const text = ref('Beijing')
const options = [{ value: 'Beijing' }, { value: 'Boston' }]
</script>

<template>
  <div class="demo-col">
    <YpAutoComplete
      v-model="text"
      :options="options"
      size="sm"
      style="max-width: 280px"
    />
    <YpAutoComplete
      :options="options"
      disabled
      placeholder="禁用"
      style="max-width: 280px"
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
import { AutoComplete } from 'yp-ui'

const text = ref('Beijing')
const options = [{ value: 'Beijing' }, { value: 'Boston' }]
</script>

<template>
  <div class="demo-col">
    <yp-auto-complete
      v-model="text"
      :options="options"
      size="sm"
      style="max-width: 280px"
    />
    <yp-auto-complete
      :options="options"
      disabled
      placeholder="禁用"
      style="max-width: 280px"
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
import { AutoComplete } from 'yp-react'

export function Demo() {
  const [text, setText] = useState('Beijing')
const options = [{ value: 'Beijing' }, { value: 'Boston' }]
  return (
    <>
      <div className="demo-col">
          <AutoComplete
            value={text} onChange={settext}
            options={options}
            size="sm"
            style={{ width: 280 }} />
          <AutoComplete
            options={options}
            disabled
            placeholder="禁用"
            style={{ width: 280 }} />
        </div>
    </>
  )
}`,
};
export const statusCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { AutoComplete } from 'yp-plus'

const text = ref('')
const options = [{ value: 'Alpha' }, { value: 'Beta' }, { value: 'Gamma' }]
</script>

<template>
  <div class="demo-col">
    <YpAutoComplete
      v-model="text"
      :options="options"
      status="error"
      placeholder="error"
      style="max-width: 280px"
    />
    <YpAutoComplete
      v-model="text"
      :options="options"
      status="warning"
      placeholder="warning"
      style="max-width: 280px"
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
import { AutoComplete } from 'yp-ui'

const text = ref('')
const options = [{ value: 'Alpha' }, { value: 'Beta' }, { value: 'Gamma' }]
</script>

<template>
  <div class="demo-col">
    <yp-auto-complete
      v-model="text"
      :options="options"
      status="error"
      placeholder="error"
      style="max-width: 280px"
    />
    <yp-auto-complete
      v-model="text"
      :options="options"
      status="warning"
      placeholder="warning"
      style="max-width: 280px"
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
import { AutoComplete } from 'yp-react'

export function Demo() {
  const [text, setText] = useState('')
const options = [{ value: 'Alpha' }, { value: 'Beta' }, { value: 'Gamma' }]
  return (
    <>
      <div className="demo-col">
          <AutoComplete
            value={text} onChange={settext}
            options={options}
            status="error"
            placeholder="error"
            style={{ width: 280 }} />
          <AutoComplete
            value={text} onChange={settext}
            options={options}
            status="warning"
            placeholder="warning"
            style={{ width: 280 }} />
        </div>
    </>
  )
}`,
};
