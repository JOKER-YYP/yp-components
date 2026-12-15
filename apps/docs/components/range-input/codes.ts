import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { RangeInput } from 'yp-plus'

const range = ref(['', ''])
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 12px">
    <YpRangeInput v-model="range" />
    <div style="font-size: 13px; color: var(--vp-c-text-2)">
      当前值：{{ range[0] || "—" }} ~ {{ range[1] || "—" }}
    </div>
  </div>
</template>`,
  vue2: `<script>
import { RangeInput } from 'yp-ui'

export default {
  data() {
    return {
    range: ['', ''],
    }
  },
}
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 12px">
    <yp-range-input v-model="range" />
    <div style="font-size: 13px; color: var(--vp-c-text-2)">
      当前值：{{ range[0] || "—" }} ~ {{ range[1] || "—" }}
    </div>
  </div>
</template>`,
  react: `import { useState } from 'react'
import { RangeInput } from 'yp-react'

export function Demo() {
  const [range, setRange] = useState(['', ''])
  return (
    <>
      <div style="display: flex; flex-direction: column; gap: 12px">
          <RangeInput value={range} onChange={setrange} />
          <div style="font-size: 13px; color: var(--vp-c-text-2)">
            当前值：{{ range[0] || "—" }} ~ {{ range[1] || "—" }}
          </div>
        </div>
    </>
  )
}`,
};
export const separatorCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { RangeInput } from 'yp-plus'

const a = ref(['100', '200'])
const b = ref(['', ''])
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 16px">
    <YpRangeInput
      v-model="a"
      separator="~"
      :placeholder="['最低价', '最高价']"
      clearable
    />
    <YpRangeInput v-model="b" range-separator="到">
      <template #separator>
        <span style="color: var(--yp-color-primary)">⟷</span>
      </template>
    </YpRangeInput>
  </div>
</template>`,
  vue2: `<script>
import { RangeInput } from 'yp-ui'

export default {
  data() {
    return {
    a: ['100', '200'],
    b: ['', ''],
    }
  },
}
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 16px">
    <yp-range-input
      v-model="a"
      separator="~"
      :placeholder="['最低价', '最高价']"
      clearable
    />
    <yp-range-input v-model="b" range-separator="到">
      <template #separator>
        <span style="color: var(--yp-color-primary)">⟷</span>
      </template>
    </yp-range-input>
  </div>
</template>`,
  react: `import { useState } from 'react'
import { RangeInput } from 'yp-react'

export function Demo() {
  const [a, setA] = useState(['100', '200'])
const [b, setB] = useState(['', ''])
  return (
    <>
      <div style="display: flex; flex-direction: column; gap: 16px">
          <RangeInput
            value={a} onChange={seta}
            separator="~"
            placeholder={['最低价', '最高价']}
            clearable />
          <RangeInput value={b} onChange={setb} rangeSeparator="到">
            <>
              <span style="color: var(--yp-color-primary)">⟷</span>
            </>
          </RangeInput>
        </div>
    </>
  )
}`,
};
export const sizeCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { RangeInput } from 'yp-plus'

const range = ref(['', ''])
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 16px">
    <YpRangeInput v-model="range" size="lg" clearable />
    <YpRangeInput v-model="range" clearable />
    <YpRangeInput v-model="range" size="sm" clearable />
  </div>
</template>`,
  vue2: `<script>
import { RangeInput } from 'yp-ui'

export default {
  data() {
    return {
    range: ['', ''],
    }
  },
}
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 16px">
    <yp-range-input v-model="range" size="lg" clearable />
    <yp-range-input v-model="range" clearable />
    <yp-range-input v-model="range" size="sm" clearable />
  </div>
</template>`,
  react: `import { useState } from 'react'
import { RangeInput } from 'yp-react'

export function Demo() {
  const [range, setRange] = useState(['', ''])
  return (
    <>
      <div style="display: flex; flex-direction: column; gap: 16px">
          <RangeInput value={range} onChange={setrange} size="lg" clearable />
          <RangeInput value={range} onChange={setrange} clearable />
          <RangeInput value={range} onChange={setrange} size="sm" clearable />
        </div>
    </>
  )
}`,
};
export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { RangeInput } from 'yp-plus'

const a = ref(['10', '20'])
const b = ref(['', ''])
const c = ref(['', ''])
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 16px">
    <YpRangeInput v-model="a" disabled label="禁用" />
    <YpRangeInput v-model="a" readonly label="只读" />
    <YpRangeInput
      v-model="b"
      clearable
      round
      status="error"
      tips="结束值需大于开始值"
      :placeholder="['开始', '结束']"
    />
    <YpRangeInput
      v-model="c"
      block
      borderless
      clearable
      label="无边框 / 通栏"
      :start-input-props="{ maxlength: 6 }"
      :end-input-props="{ maxlength: 6 }"
    />
  </div>
</template>`,
  vue2: `<script>
import { RangeInput } from 'yp-ui'

export default {
  data() {
    return {
    a: ['10', '20'],
    b: ['', ''],
    c: ['', ''],
    }
  },
}
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 16px">
    <yp-range-input v-model="a" disabled label="禁用" />
    <yp-range-input v-model="a" readonly label="只读" />
    <yp-range-input
      v-model="b"
      clearable
      round
      status="error"
      tips="结束值需大于开始值"
      :placeholder="['开始', '结束']"
    />
    <yp-range-input
      v-model="c"
      block
      borderless
      clearable
      label="无边框 / 通栏"
      :start-input-props="{ maxlength: 6 }"
      :end-input-props="{ maxlength: 6 }"
    />
  </div>
</template>`,
  react: `import { useState } from 'react'
import { RangeInput } from 'yp-react'

export function Demo() {
  const [a, setA] = useState(['10', '20'])
const [b, setB] = useState(['', ''])
const [c, setC] = useState(['', ''])
  return (
    <>
      <div style="display: flex; flex-direction: column; gap: 16px">
          <RangeInput value={a} onChange={seta} disabled label="禁用" />
          <RangeInput value={a} onChange={seta} readonly label="只读" />
          <RangeInput
            value={b} onChange={setb}
            clearable
            round
            status="error"
            tips="结束值需大于开始值"
            placeholder={['开始', '结束']} />
          <RangeInput
            value={c} onChange={setc}
            block
            borderless
            clearable
            label="无边框 / 通栏"
            startInputProps={{ maxlength: 6 }}
            endInputProps={{ maxlength: 6 }} />
        </div>
    </>
  )
}`,
};
