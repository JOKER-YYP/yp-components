import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { TreeSelect } from 'yp-plus'

const value = ref(null)
const options = [ { value: 'fruits', label: '水果', children: [ { value: 'apple', label: '苹果' }, { value: 'banana', label: '香蕉' }, { value: 'orange', label: '橙子' }, ], }, { value: 'veg', label: '蔬菜', children: [ { value: 'tomato', label: '番茄' }, { value: 'potato', label: '土豆' }, ], }, ]
</script>

<template>
  <YpTreeSelect
    v-model="value"
    :options="options"
    default-expand-all
    style="max-width: 280px"
  />
</template>`,
  vue2: `<script>
import { ref } from 'vue'
import { TreeSelect } from 'yp-ui'

const value = ref(null)
const options = [ { value: 'fruits', label: '水果', children: [ { value: 'apple', label: '苹果' }, { value: 'banana', label: '香蕉' }, { value: 'orange', label: '橙子' }, ], }, { value: 'veg', label: '蔬菜', children: [ { value: 'tomato', label: '番茄' }, { value: 'potato', label: '土豆' }, ], }, ]
</script>

<template>
  <yp-tree-select
    v-model="value"
    :options="options"
    default-expand-all
    style="max-width: 280px"
  />
</template>`,
  react: `import { useState } from 'react'
import { TreeSelect } from 'yp-react'

export function Demo() {
  const [value, setValue] = useState(null)
const options = [ { value: 'fruits', label: '水果', children: [ { value: 'apple', label: '苹果' }, { value: 'banana', label: '香蕉' }, { value: 'orange', label: '橙子' }, ], }, { value: 'veg', label: '蔬菜', children: [ { value: 'tomato', label: '番茄' }, { value: 'potato', label: '土豆' }, ], }, ]
  return (
    <>
      <TreeSelect
          value={value} onChange={setvalue}
          options={options}
          default-expand-all
          style={{ width: 280 }} />
    </>
  )
}`,
};
export const lineCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { TreeSelect } from 'yp-plus'

const value = ref('drive-my-car')
const options = [ { value: 'rubber-soul', label: 'Rubber Soul', children: [ { value: 'drive-my-car', label: 'Drive My Car' }, { value: 'norwegian-wood', label: 'Norwegian Wood' }, { value: 'you-wont-see-me', label: "You Won't See Me" }, { value: 'nowhere-man', label: 'Nowhere Man' }, ], }, { value: 'help', label: 'Help!', children: [ { value: 'help-title', label: 'Help!' }, { value: 'the-night-before', label: 'The Night Before' }, { value: 'youve-got-to-hide', label: "You've Got to Hide Your Love Away" }, ], },
]
</script>

<template>
  <YpTreeSelect
    v-model="value"
    :options="options"
    show-line
    default-expand-all
    style="max-width: 280px"
  />
</template>`,
  vue2: `<script>
import { ref } from 'vue'
import { TreeSelect } from 'yp-ui'

const value = ref('drive-my-car')
const options = [ { value: 'rubber-soul', label: 'Rubber Soul', children: [ { value: 'drive-my-car', label: 'Drive My Car' }, { value: 'norwegian-wood', label: 'Norwegian Wood' }, { value: 'you-wont-see-me', label: "You Won't See Me" }, { value: 'nowhere-man', label: 'Nowhere Man' }, ], }, { value: 'help', label: 'Help!', children: [ { value: 'help-title', label: 'Help!' }, { value: 'the-night-before', label: 'The Night Before' }, { value: 'youve-got-to-hide', label: "You've Got to Hide Your Love Away" }, ], },
]
</script>

<template>
  <yp-tree-select
    v-model="value"
    :options="options"
    show-line
    default-expand-all
    style="max-width: 280px"
  />
</template>`,
  react: `import { useState } from 'react'
import { TreeSelect } from 'yp-react'

export function Demo() {
  const [value, setValue] = useState('drive-my-car')
const options = [ { value: 'rubber-soul', label: 'Rubber Soul', children: [ { value: 'drive-my-car', label: 'Drive My Car' }, { value: 'norwegian-wood', label: 'Norwegian Wood' }, { value: 'you-wont-see-me', label: "You Won't See Me" }, { value: 'nowhere-man', label: 'Nowhere Man' }, ], }, { value: 'help', label: 'Help!', children: [ { value: 'help-title', label: 'Help!' }, { value: 'the-night-before', label: 'The Night Before' }, { value: 'youve-got-to-hide', label: "You've Got to Hide Your Love Away" }, ], },
  ]
  return (
    <>
      <TreeSelect
          value={value} onChange={setvalue}
          options={options}
          show-line
          default-expand-all
          style={{ width: 280 }} />
    </>
  )
}`,
};
export const filterableCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { TreeSelect } from 'yp-plus'

const single = ref(null)
const multiple = ref<Array<string | number>>(['norwegian-wood'])
const options = [ { value: 'rubber-soul', label: 'Rubber Soul', children: [ { value: 'drive-my-car', label: 'Drive My Car' }, { value: 'norwegian-wood', label: 'Norwegian Wood' }, { value: 'you-wont-see-me', label: "You Won't See Me" }, ], }, { value: 'help', label: 'Help!', children: [ { value: 'help-title', label: 'Help!' }, { value: 'the-night-before', label: 'The Night Before' }, ], },
]
</script>

<template>
  <div class="demo-col">
    <YpTreeSelect
      v-model="single"
      :options="options"
      filterable
      clearable
      default-expand-all
      placeholder="请选择"
      style="max-width: 280px"
    />
    <YpTreeSelect
      v-model="multiple"
      :options="options"
      multiple
      filterable
      clearable
      default-expand-all
      placeholder="请选择"
      style="max-width: 280px"
    />
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { TreeSelect } from 'yp-ui'

const single = ref(null)
const multiple = ref<Array<string | number>>(['norwegian-wood'])
const options = [ { value: 'rubber-soul', label: 'Rubber Soul', children: [ { value: 'drive-my-car', label: 'Drive My Car' }, { value: 'norwegian-wood', label: 'Norwegian Wood' }, { value: 'you-wont-see-me', label: "You Won't See Me" }, ], }, { value: 'help', label: 'Help!', children: [ { value: 'help-title', label: 'Help!' }, { value: 'the-night-before', label: 'The Night Before' }, ], },
]
</script>

<template>
  <div class="demo-col">
    <yp-tree-select
      v-model="single"
      :options="options"
      filterable
      clearable
      default-expand-all
      placeholder="请选择"
      style="max-width: 280px"
    />
    <yp-tree-select
      v-model="multiple"
      :options="options"
      multiple
      filterable
      clearable
      default-expand-all
      placeholder="请选择"
      style="max-width: 280px"
    />
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>`,
  react: `import { useState } from 'react'
import { TreeSelect } from 'yp-react'

export function Demo() {
  const [single, setSingle] = useState(null)
const multiple = ref<Array<string | number>>(['norwegian-wood'])
const options = [ { value: 'rubber-soul', label: 'Rubber Soul', children: [ { value: 'drive-my-car', label: 'Drive My Car' }, { value: 'norwegian-wood', label: 'Norwegian Wood' }, { value: 'you-wont-see-me', label: "You Won't See Me" }, ], }, { value: 'help', label: 'Help!', children: [ { value: 'help-title', label: 'Help!' }, { value: 'the-night-before', label: 'The Night Before' }, ], },
  ]
  return (
    <>
      <div className="demo-col">
          <TreeSelect
            value={single} onChange={setsingle}
            options={options}
            filterable
            clearable
            default-expand-all
            placeholder="请选择"
            style={{ width: 280 }} />
          <TreeSelect
            value={multiple} onChange={setmultiple}
            options={options}
            multiple
            filterable
            clearable
            default-expand-all
            placeholder="请选择"
            style={{ width: 280 }} />
        </div>
    </>
  )
}`,
};
export const clearCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { TreeSelect } from 'yp-plus'

const value = ref('apple')
const options = [ { value: 'fruits', label: '水果', children: [ { value: 'apple', label: '苹果' }, { value: 'banana', label: '香蕉' }, ], }, { value: 'veg', label: '蔬菜' }, ]
</script>

<template>
  <YpTreeSelect
    v-model="value"
    :options="options"
    clearable
    filterable
    default-expand-all
    style="max-width: 280px"
  />
</template>`,
  vue2: `<script>
import { ref } from 'vue'
import { TreeSelect } from 'yp-ui'

const value = ref('apple')
const options = [ { value: 'fruits', label: '水果', children: [ { value: 'apple', label: '苹果' }, { value: 'banana', label: '香蕉' }, ], }, { value: 'veg', label: '蔬菜' }, ]
</script>

<template>
  <yp-tree-select
    v-model="value"
    :options="options"
    clearable
    filterable
    default-expand-all
    style="max-width: 280px"
  />
</template>`,
  react: `import { useState } from 'react'
import { TreeSelect } from 'yp-react'

export function Demo() {
  const [value, setValue] = useState('apple')
const options = [ { value: 'fruits', label: '水果', children: [ { value: 'apple', label: '苹果' }, { value: 'banana', label: '香蕉' }, ], }, { value: 'veg', label: '蔬菜' }, ]
  return (
    <>
      <TreeSelect
          value={value} onChange={setvalue}
          options={options}
          clearable
          filterable
          default-expand-all
          style={{ width: 280 }} />
    </>
  )
}`,
};
export const multipleCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { TreeSelect } from 'yp-plus'

const value = ref(['apple'])
const options = [ { value: 'fruits', label: '水果', children: [ { value: 'apple', label: '苹果' }, { value: 'banana', label: '香蕉' }, { value: 'orange', label: '橙子' }, ], }, { value: 'veg', label: '蔬菜', children: [ { value: 'tomato', label: '番茄' }, { value: 'potato', label: '土豆' }, ], },
]
</script>

<template>
  <YpTreeSelect
    v-model="value"
    :options="options"
    multiple
    filterable
    clearable
    default-expand-all
    :max-tag-count="2"
    style="max-width: 360px"
  />
</template>`,
  vue2: `<script>
import { ref } from 'vue'
import { TreeSelect } from 'yp-ui'

const value = ref(['apple'])
const options = [ { value: 'fruits', label: '水果', children: [ { value: 'apple', label: '苹果' }, { value: 'banana', label: '香蕉' }, { value: 'orange', label: '橙子' }, ], }, { value: 'veg', label: '蔬菜', children: [ { value: 'tomato', label: '番茄' }, { value: 'potato', label: '土豆' }, ], },
]
</script>

<template>
  <yp-tree-select
    v-model="value"
    :options="options"
    multiple
    filterable
    clearable
    default-expand-all
    :max-tag-count="2"
    style="max-width: 360px"
  />
</template>`,
  react: `import { useState } from 'react'
import { TreeSelect } from 'yp-react'

export function Demo() {
  const [value, setValue] = useState(['apple'])
const options = [ { value: 'fruits', label: '水果', children: [ { value: 'apple', label: '苹果' }, { value: 'banana', label: '香蕉' }, { value: 'orange', label: '橙子' }, ], }, { value: 'veg', label: '蔬菜', children: [ { value: 'tomato', label: '番茄' }, { value: 'potato', label: '土豆' }, ], },
  ]
  return (
    <>
      <TreeSelect
          value={value} onChange={setvalue}
          options={options}
          multiple
          filterable
          clearable
          default-expand-all
          maxTagCount={2}
          style={{ width: 360 }} />
    </>
  )
}`,
};
export const checkableCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { TreeSelect } from 'yp-plus'

const value = ref([])
const options = [ { value: 'fruits', label: '水果', children: [ { value: 'apple', label: '苹果' }, { value: 'banana', label: '香蕉' }, ], }, { value: 'veg', label: '蔬菜', children: [ { value: 'tomato', label: '番茄' }, { value: 'potato', label: '土豆' }, ], },
]
</script>

<template>
  <div class="demo-col">
    <YpTreeSelect
      v-model="value"
      :options="options"
      checkable
      default-expand-all
      style="max-width: 320px"
    />
    <p class="demo-hint">已选：{{ value.join("、") || "无" }}</p>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-width: 360px;
}
.demo-hint {
  margin: 0;
  font-size: 13px;
  color: var(--vp-c-text-2);
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { TreeSelect } from 'yp-ui'

const value = ref([])
const options = [ { value: 'fruits', label: '水果', children: [ { value: 'apple', label: '苹果' }, { value: 'banana', label: '香蕉' }, ], }, { value: 'veg', label: '蔬菜', children: [ { value: 'tomato', label: '番茄' }, { value: 'potato', label: '土豆' }, ], },
]
</script>

<template>
  <div class="demo-col">
    <yp-tree-select
      v-model="value"
      :options="options"
      checkable
      default-expand-all
      style="max-width: 320px"
    />
    <p class="demo-hint">已选：{{ value.join("、") || "无" }}</p>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-width: 360px;
}
.demo-hint {
  margin: 0;
  font-size: 13px;
  color: var(--vp-c-text-2);
}
</style>`,
  react: `import { useState } from 'react'
import { TreeSelect } from 'yp-react'

export function Demo() {
  const [value, setValue] = useState([])
const options = [ { value: 'fruits', label: '水果', children: [ { value: 'apple', label: '苹果' }, { value: 'banana', label: '香蕉' }, ], }, { value: 'veg', label: '蔬菜', children: [ { value: 'tomato', label: '番茄' }, { value: 'potato', label: '土豆' }, ], },
  ]
  return (
    <>
      <div className="demo-col">
          <TreeSelect
            value={value} onChange={setvalue}
            options={options}
            checkable
            default-expand-all
            style={{ width: 320 }} />
          <p className="demo-hint">已选：{{ value.join("、") || "无" }}</p>
        </div>
    </>
  )
}`,
};
export const asyncCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { TreeSelect } from 'yp-plus'

import type { TreeSelectOption } from 'yp-shared'
const value = ref(null)
const options = ref([ { value: '0', label: 'Expand to load', isLeaf: false }, { value: '1', label: 'Expand to load', isLeaf: false }, { value: '2', label: 'Leaf node', isLeaf: true },
])
let id = 0
function load(node: { value: string | number }, resolve: (children: TreeSelectOption[]) => void) { setTimeout(() => { resolve([ { value: \`\${node.value}-0-\${++id}\`, label: \`Child Node \${id}\`, isLeaf: false, }, { value: \`\${node.value}-1-\${++id}\`, label: \`Child Node \${id}\`, isLeaf: true, }, ]) }, 400)
}
</script>

<template>
  <YpTreeSelect
    v-model="value"
    v-model:options="options"
    lazy
    :load="load"
    style="max-width: 280px"
  />
</template>`,
  vue2: `<script>
import { ref } from 'vue'
import { TreeSelect } from 'yp-ui'

import type { TreeSelectOption } from 'yp-shared'
const value = ref(null)
const options = ref([ { value: '0', label: 'Expand to load', isLeaf: false }, { value: '1', label: 'Expand to load', isLeaf: false }, { value: '2', label: 'Leaf node', isLeaf: true },
])
let id = 0
function load(node: { value: string | number }, resolve: (children: TreeSelectOption[]) => void) { setTimeout(() => { resolve([ { value: \`\${node.value}-0-\${++id}\`, label: \`Child Node \${id}\`, isLeaf: false, }, { value: \`\${node.value}-1-\${++id}\`, label: \`Child Node \${id}\`, isLeaf: true, }, ]) }, 400)
}
</script>

<template>
  <yp-tree-select
    v-model="value"
    v-model:options="options"
    lazy
    :load="load"
    style="max-width: 280px"
  />
</template>`,
  react: `import { useState } from 'react'
import { TreeSelect } from 'yp-react'

export function Demo() {
  const [value, setValue] = useState(null)
const [options, setOptions] = useState([ { value: '0', label: 'Expand to load', isLeaf: false }, { value: '1', label: 'Expand to load', isLeaf: false }, { value: '2', label: 'Leaf node', isLeaf: true },
])
let id = 0
function load(node: { value: string | number }, resolve: (children: TreeSelectOption[]) => void) { setTimeout(() => { resolve([ { value: \`\${node.value}-0-\${++id}\`, label: \`Child Node \${id}\`, isLeaf: false, }, { value: \`\${node.value}-1-\${++id}\`, label: \`Child Node \${id}\`, isLeaf: true, }, ]) }, 400)
  }
return (
    <>
      <TreeSelect
          value={value} onChange={setvalue}
          options={options} onOptionsChange={setOptions}
          lazy
          load={load}
          style={{ width: 280 }} />
    </>
  )
}`,
};
