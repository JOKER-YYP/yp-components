import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { DynamicInput } from 'yp-plus'

const list = ref(['行 1'])
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 12px">
    <YpDynamicInput v-model="list" clearable />
    <div style="font-size: 13px; color: var(--vp-c-text-2)">
      共 {{ list.length }} 项
    </div>
  </div>
</template>`,
  vue2: `<script>
import { DynamicInput } from 'yp-ui'

export default {
  data() {
    return {
    list: ['行 1'],
    }
  },
}
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 12px">
    <yp-dynamic-input v-model="list" clearable />
    <div style="font-size: 13px; color: var(--vp-c-text-2)">
      共 {{ list.length }} 项
    </div>
  </div>
</template>`,
  react: `import { useState } from 'react'
import { DynamicInput } from 'yp-react'

export function Demo() {
  const [list, setList] = useState(['行 1'])
  return (
    <>
      <div style="display: flex; flex-direction: column; gap: 12px">
          <DynamicInput value={list} onChange={setlist} clearable />
          <div style="font-size: 13px; color: var(--vp-c-text-2)">
            共 {{ list.length }} 项
          </div>
        </div>
    </>
  )
}`,
};
export const pairCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { DynamicInput } from 'yp-plus'

const list = ref([ { key: 'name', value: 'YP' }, { key: 'version', value: '0.1.0' },
])
</script>

<template>
  <YpDynamicInput
    v-model="list"
    preset="pair"
    key-placeholder="属性名"
    value-placeholder="属性值"
    clearable
    create-button-text="添加属性"
  />
</template>`,
  vue2: `<script>
import { DynamicInput } from 'yp-ui'

export default {
  data() {
    return {
    list: [ { key: 'name', value: 'YP' }, { key: 'version', value: '0.1.0' },
],
    }
  },
}
</script>

<template>
  <yp-dynamic-input
    v-model="list"
    preset="pair"
    key-placeholder="属性名"
    value-placeholder="属性值"
    clearable
    create-button-text="添加属性"
  />
</template>`,
  react: `import { useState } from 'react'
import { DynamicInput } from 'yp-react'

export function Demo() {
  const [list, setList] = useState([ { key: 'name', value: 'YP' }, { key: 'version', value: '0.1.0' },
])
  return (
    <>
      <DynamicInput
          value={list} onChange={setlist}
          preset="pair"
          keyPlaceholder="属性名"
          valuePlaceholder="属性值"
          clearable
          createButtonText="添加属性" />
    </>
  )
}`,
};
export const limitCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { DynamicInput } from 'yp-plus'

const list = ref(['A', 'B'])
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 16px">
    <YpDynamicInput
      v-model="list"
      :min="1"
      :max="4"
      show-sort-button
      clearable
      create-button-text="继续添加"
    />
    <YpDynamicInput v-model="list" disabled placeholder="禁用" />
  </div>
</template>`,
  vue2: `<script>
import { DynamicInput } from 'yp-ui'

export default {
  data() {
    return {
    list: ['A', 'B'],
    }
  },
}
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 16px">
    <yp-dynamic-input
      v-model="list"
      :min="1"
      :max="4"
      show-sort-button
      clearable
      create-button-text="继续添加"
    />
    <yp-dynamic-input v-model="list" disabled placeholder="禁用" />
  </div>
</template>`,
  react: `import { useState } from 'react'
import { DynamicInput } from 'yp-react'

export function Demo() {
  const [list, setList] = useState(['A', 'B'])
  return (
    <>
      <div style="display: flex; flex-direction: column; gap: 16px">
          <DynamicInput
            value={list} onChange={setlist}
            min={1}
            max={4}
            show-sort-button
            clearable
            createButtonText="继续添加" />
          <DynamicInput value={list} onChange={setlist} disabled placeholder="禁用" />
        </div>
    </>
  )
}`,
};
export const customCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Checkbox, DynamicInput, Input } from 'yp-plus'

type Item = { id: string; label: string; required: boolean }
const list = ref([{ id: '1', label: '标题', required: true }])
function onCreate: Item { return { id: String(Date.now()), label: '', required: false, }
}
</script>

<template>
  <YpDynamicInput
    v-model="list"
    :min="1"
    :max="5"
    key-field="id"
    :on-create="onCreate"
    create-button-text="添加字段"
  >
    <template #default="{ value, update }">
      <YpInput
        :model-value="value.label"
        placeholder="字段名"
        style="flex: 1"
        @update:model-value="(v) => update({ ...value, label: v })"
      />
      <YpCheckbox
        :model-value="value.required"
        @update:model-value="(v) => update({ ...value, required: v })"
      >
        必填
      </YpCheckbox>
    </template>
  </YpDynamicInput>
</template>`,
  vue2: `<script>
import { ref } from 'vue'
import { Checkbox, DynamicInput, Input } from 'yp-ui'

type Item = { id: string; label: string; required: boolean }
const list = ref([{ id: '1', label: '标题', required: true }])
function onCreate: Item { return { id: String(Date.now()), label: '', required: false, }
}
</script>

<template>
  <yp-dynamic-input
    v-model="list"
    :min="1"
    :max="5"
    key-field="id"
    :on-create="onCreate"
    create-button-text="添加字段"
  >
    <template #default="{ value, update }">
      <yp-input
        :model-value="value.label"
        placeholder="字段名"
        style="flex: 1"
        @update:model-value="(v) => update({ ...value, label: v })"
      />
      <yp-checkbox
        :model-value="value.required"
        @update:model-value="(v) => update({ ...value, required: v })"
      >
        必填
      </yp-checkbox>
    </template>
  </yp-dynamic-input>
</template>`,
  react: `import { useState } from 'react'
import { Checkbox, DynamicInput, Input } from 'yp-react'

export function Demo() {
  const [list, setList] = useState([{ id: '1', label: '标题', required: true }])
  type Item = { id: string; label: string; required: boolean }
function onCreate: Item { return { id: String(Date.now()), label: '', required: false, }
  }
return (
    <>
      <DynamicInput
          value={list} onChange={setlist}
          min={1}
          max={5}
          keyField="id"
          onCreate={onCreate}
          createButtonText="添加字段"
        >
          <>
            <Input
              modelValue={value.label}
              placeholder="字段名"
              style="flex: 1"
              @update:model-value="(v) => update({ ...value, label: v })"
            />
            <Checkbox
              modelValue={value.required}
              @update:model-value="(v) => update({ ...value, required: v })"
            >
              必填
            </Checkbox>
          </>
        </DynamicInput>
    </>
  )
}`,
};
