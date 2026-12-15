import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Mention } from 'yp-plus'

const text = ref('')
const options = [ { value: 'Alice', label: 'Alice' }, { value: 'Bob', label: 'Bob' }, { value: 'Carol', label: 'Carol', disabled: true }, { value: 'Dave', label: 'Dave' },
]
</script>

<template>
  <YpMention v-model="text" :options="options" placeholder="输入 @ 提及用户" />
</template>`,
  vue2: `<script>
import { ref } from 'vue'
import { Mention } from 'yp-ui'

const text = ref('')
const options = [ { value: 'Alice', label: 'Alice' }, { value: 'Bob', label: 'Bob' }, { value: 'Carol', label: 'Carol', disabled: true }, { value: 'Dave', label: 'Dave' },
]
</script>

<template>
  <yp-mention v-model="text" :options="options" placeholder="输入 @ 提及用户" />
</template>`,
  react: `import { useState } from 'react'
import { Mention } from 'yp-react'

export function Demo() {
  const [text, setText] = useState('')
const options = [ { value: 'Alice', label: 'Alice' }, { value: 'Bob', label: 'Bob' }, { value: 'Carol', label: 'Carol', disabled: true }, { value: 'Dave', label: 'Dave' },
  ]
  return (
    <>
      <Mention value={text} onChange={settext} options={options} placeholder="输入 @ 提及用户" />
    </>
  )
}`,
};
export const prefixCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Mention } from 'yp-plus'

const text = ref('')
const atOptions = [ { value: 'Alice', label: 'Alice' }, { value: 'Bob', label: 'Bob' },
]
const tagOptions = [ { value: 'bug', label: '#bug' }, { value: 'feat', label: '#feat' }, { value: 'docs', label: '#docs' },
]
const options = ref(atOptions)
function onSearch(_pattern: string, prefix: string) { options.value = prefix === '#' ? tagOptions : atOptions
}
</script>

<template>
  <YpMention
    v-model="text"
    :options="options"
    :prefix="['@', '#']"
    placeholder="输入 @ 提人，# 提标签"
    @search="onSearch"
  />
</template>`,
  vue2: `<script>
import { ref } from 'vue'
import { Mention } from 'yp-ui'

const text = ref('')
const atOptions = [ { value: 'Alice', label: 'Alice' }, { value: 'Bob', label: 'Bob' },
]
const tagOptions = [ { value: 'bug', label: '#bug' }, { value: 'feat', label: '#feat' }, { value: 'docs', label: '#docs' },
]
const options = ref(atOptions)
function onSearch(_pattern: string, prefix: string) { options.value = prefix === '#' ? tagOptions : atOptions
}
</script>

<template>
  <yp-mention
    v-model="text"
    :options="options"
    :prefix="['@', '#']"
    placeholder="输入 @ 提人，# 提标签"
    @search="onSearch"
  />
</template>`,
  react: `import { useState } from 'react'
import { Mention } from 'yp-react'

export function Demo() {
  const [text, setText] = useState('')
const [options, setOptions] = useState(atOptions)
const atOptions = [ { value: 'Alice', label: 'Alice' }, { value: 'Bob', label: 'Bob' },
  ]
  const tagOptions = [ { value: 'bug', label: '#bug' }, { value: 'feat', label: '#feat' }, { value: 'docs', label: '#docs' },
  ]
  function onSearch(_pattern: string, prefix: string) { options.value = prefix === '#' ? tagOptions : atOptions
  }
return (
    <>
      <Mention
          value={text} onChange={settext}
          options={options}
          prefix={['@', '#']}
          placeholder="输入 @ 提人，# 提标签"
          onSearch={onSearch} />
    </>
  )
}`,
};
export const asyncCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Mention } from 'yp-plus'

const text = ref('')
const loading = ref(false)
const options = ref<Array<{ value: string; label: string }>>([])
const all = [ { value: 'Fuphoenixes', label: 'Fuphoenixes' }, { value: 'kooriookami', label: 'kooriookami' }, { value: 'Jeremy', label: 'Jeremy' }, { value: 'btea', label: 'btea' },
]
let timer: ReturnType<typeof setTimeout> | undefined
function onSearch(pattern: string) { loading.value = true
options.value = [] clearTimeout(timer)
timer = setTimeout(() => { options.value = all.filter( (o) => o.label.toLowerCase().includes(pattern.toLowerCase()) ||
o.value.toLowerCase().includes(pattern.toLowerCase()), ) 
loading.value = false }, 400)
}
</script>

<template>
  <YpMention
    v-model="text"
    :options="options"
    :loading="loading"
    :filter-option="false"
    placeholder="异步搜索用户"
    @search="onSearch"
  />
</template>`,
  vue2: `<script>
import { ref } from 'vue'
import { Mention } from 'yp-ui'

const text = ref('')
const loading = ref(false)
const options = ref<Array<{ value: string; label: string }>>([])
const all = [ { value: 'Fuphoenixes', label: 'Fuphoenixes' }, { value: 'kooriookami', label: 'kooriookami' }, { value: 'Jeremy', label: 'Jeremy' }, { value: 'btea', label: 'btea' },
]
let timer: ReturnType<typeof setTimeout> | undefined
function onSearch(pattern: string) { loading.value = true
options.value = [] clearTimeout(timer)
timer = setTimeout(() => { options.value = all.filter( (o) => o.label.toLowerCase().includes(pattern.toLowerCase()) ||
o.value.toLowerCase().includes(pattern.toLowerCase()), ) 
loading.value = false }, 400)
}
</script>

<template>
  <yp-mention
    v-model="text"
    :options="options"
    :loading="loading"
    :filter-option="false"
    placeholder="异步搜索用户"
    @search="onSearch"
  />
</template>`,
  react: `import { useState } from 'react'
import { Mention } from 'yp-react'

export function Demo() {
  const [text, setText] = useState('')
const [loading, setLoading] = useState(false)
const options = ref<Array<{ value: string; label: string }>>([])
const all = [ { value: 'Fuphoenixes', label: 'Fuphoenixes' }, { value: 'kooriookami', label: 'kooriookami' }, { value: 'Jeremy', label: 'Jeremy' }, { value: 'btea', label: 'btea' },
  ]
let timer: ReturnType<typeof setTimeout> | undefined
function onSearch(pattern: string) { loading.value = true
options.value = [] clearTimeout(timer)
timer = setTimeout(() => { options.value = all.filter( (o) => o.label.toLowerCase().includes(pattern.toLowerCase()) ||
o.value.toLowerCase().includes(pattern.toLowerCase()), ) 
loading.value = false }, 400)
  }
return (
    <>
      <Mention
          value={text} onChange={settext}
          options={options}
          loading={loading}
          filterOption={false}
          placeholder="异步搜索用户"
          onSearch={onSearch} />
    </>
  )
}`,
};
export const fieldCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Mention } from 'yp-plus'

const text = ref('')
const fieldNames = { label: 'name', value: 'id', disabled: 'unable' }
const options = [ { name: 'Fuphoenixes', id: 'Fuphoenixes', unable: true }, { name: 'kooriookami', id: 'kooriookami' }, { name: 'Jeremy', id: 'Jeremy', unable: true }, { name: 'btea', id: 'btea' },
]
</script>

<template>
  <YpMention
    v-model="text"
    :options="options"
    :props="fieldNames"
    placeholder="自定义字段映射"
  />
</template>`,
  vue2: `<script>
import { ref } from 'vue'
import { Mention } from 'yp-ui'

const text = ref('')
const fieldNames = { label: 'name', value: 'id', disabled: 'unable' }
const options = [ { name: 'Fuphoenixes', id: 'Fuphoenixes', unable: true }, { name: 'kooriookami', id: 'kooriookami' }, { name: 'Jeremy', id: 'Jeremy', unable: true }, { name: 'btea', id: 'btea' },
]
</script>

<template>
  <yp-mention
    v-model="text"
    :options="options"
    :props="fieldNames"
    placeholder="自定义字段映射"
  />
</template>`,
  react: `import { useState } from 'react'
import { Mention } from 'yp-react'

export function Demo() {
  const [text, setText] = useState('')
const fieldNames = { label: 'name', value: 'id', disabled: 'unable' }
const options = [ { name: 'Fuphoenixes', id: 'Fuphoenixes', unable: true }, { name: 'kooriookami', id: 'kooriookami' }, { name: 'Jeremy', id: 'Jeremy', unable: true }, { name: 'btea', id: 'btea' },
  ]
  return (
    <>
      <Mention
          value={text} onChange={settext}
          options={options}
          props={fieldNames}
          placeholder="自定义字段映射" />
    </>
  )
}`,
};
export const typeCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Mention } from 'yp-plus'

const text = ref('')
const area = ref('')
const options = [ { value: 'Alice', label: 'Alice' }, { value: 'Bob', label: 'Bob' }, { value: 'Carol', label: 'Carol' },
]
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 12px">
    <YpMention
      v-model="text"
      type="text"
      clearable
      :options="options"
      placeholder="单行输入 + 可清空"
    />
    <YpMention
      v-model="area"
      :options="options"
      :autosize="{ minRows: 2, maxRows: 6 }"
      whole
      highlight
      highlight-color="rgba(22, 119, 255, 0.18)"
      status="warning"
      placeholder="whole 整串选中删除 + highlight 高亮"
    />
  </div>
</template>`,
  vue2: `<script>
import { ref } from 'vue'
import { Mention } from 'yp-ui'

const text = ref('')
const area = ref('')
const options = [ { value: 'Alice', label: 'Alice' }, { value: 'Bob', label: 'Bob' }, { value: 'Carol', label: 'Carol' },
]
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 12px">
    <yp-mention
      v-model="text"
      type="text"
      clearable
      :options="options"
      placeholder="单行输入 + 可清空"
    />
    <yp-mention
      v-model="area"
      :options="options"
      :autosize="{ minRows: 2, maxRows: 6 }"
      whole
      highlight
      highlight-color="rgba(22, 119, 255, 0.18)"
      status="warning"
      placeholder="whole 整串选中删除 + highlight 高亮"
    />
  </div>
</template>`,
  react: `import { useState } from 'react'
import { Mention } from 'yp-react'

export function Demo() {
  const [text, setText] = useState('')
const [area, setArea] = useState('')
const options = [ { value: 'Alice', label: 'Alice' }, { value: 'Bob', label: 'Bob' }, { value: 'Carol', label: 'Carol' },
  ]
  return (
    <>
      <div style="display: flex; flex-direction: column; gap: 12px">
          <Mention
            value={text} onChange={settext}
            type="text"
            clearable
            options={options}
            placeholder="单行输入 + 可清空" />
          <Mention
            value={area} onChange={setarea}
            options={options}
            autosize={{ minRows: 2, maxRows: 6 }}
            whole
            highlight
            highlightColor="rgba(22, 119, 255, 0.18)"
            status="warning"
            placeholder="whole 整串选中删除 + highlight 高亮" />
        </div>
    </>
  )
}`,
};
export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Mention } from 'yp-plus'

const text = ref('已禁用内容')
const readonlyText = ref('只读内容 @Alice ')
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 12px">
    <YpMention v-model="text" disabled :options="[]" placeholder="禁用" />
    <YpMention
      v-model="readonlyText"
      readonly
      :options="[{ value: 'Alice', label: 'Alice' }]"
      placeholder="只读"
    />
  </div>
</template>`,
  vue2: `<script>
import { Mention } from 'yp-ui'

export default {
  data() {
    return {
    text: '已禁用内容',
    readonlyText: '只读内容 @Alice ',
    }
  },
}
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 12px">
    <yp-mention v-model="text" disabled :options="[]" placeholder="禁用" />
    <yp-mention
      v-model="readonlyText"
      readonly
      :options="[{ value: 'Alice', label: 'Alice' }]"
      placeholder="只读"
    />
  </div>
</template>`,
  react: `import { useState } from 'react'
import { Mention } from 'yp-react'

export function Demo() {
  const [text, setText] = useState('已禁用内容')
const [readonlyText, setReadonlyText] = useState('只读内容 @Alice ')
  return (
    <>
      <div style="display: flex; flex-direction: column; gap: 12px">
          <Mention value={text} onChange={settext} disabled options={[]} placeholder="禁用" />
          <Mention
            value={readonlyText} onChange={setreadonlyText}
            readonly
            options={[{ value: 'Alice', label: 'Alice' }]}
            placeholder="只读" />
        </div>
    </>
  )
}`,
};
