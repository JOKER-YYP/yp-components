import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { InputOTP } from 'yp-plus'

const value = ref('')
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 12px">
    <YpInputOTP v-model="value" autocomplete="one-time-code" />
    <div style="font-size: 13px; color: var(--vp-c-text-2)">
      当前值：{{ value || "（空）" }}
    </div>
  </div>
</template>`,
  vue2: `<script>
import { InputOTP } from 'yp-ui'

export default {
  data() {
    return {
    value: '',
    }
  },
}
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 12px">
    <yp-input-otp v-model="value" autocomplete="one-time-code" />
    <div style="font-size: 13px; color: var(--vp-c-text-2)">
      当前值：{{ value || "（空）" }}
    </div>
  </div>
</template>`,
  react: `import { useState } from 'react'
import { InputOTP } from 'yp-react'

export function Demo() {
  const [value, setValue] = useState('')
  return (
    <>
      <div style="display: flex; flex-direction: column; gap: 12px">
          <InputOTP value={value} onChange={setvalue} autocomplete="one-time-code" />
          <div style="font-size: 13px; color: var(--vp-c-text-2)">
            当前值：{{ value || "（空）" }}
          </div>
        </div>
    </>
  )
}`,
};
export const lengthCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { InputOTP } from 'yp-plus'

const four = ref('')
const eight = ref('')
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 16px">
    <YpInputOTP v-model="four" :length="4" />
    <YpInputOTP v-model="eight" :length="8" />
  </div>
</template>`,
  vue2: `<script>
import { InputOTP } from 'yp-ui'

export default {
  data() {
    return {
    four: '',
    eight: '',
    }
  },
}
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 16px">
    <yp-input-otp v-model="four" :length="4" />
    <yp-input-otp v-model="eight" :length="8" />
  </div>
</template>`,
  react: `import { useState } from 'react'
import { InputOTP } from 'yp-react'

export function Demo() {
  const [four, setFour] = useState('')
const [eight, setEight] = useState('')
  return (
    <>
      <div style="display: flex; flex-direction: column; gap: 16px">
          <InputOTP value={four} onChange={setfour} length={4} />
          <InputOTP value={eight} onChange={seteight} length={8} />
        </div>
    </>
  )
}`,
};
export const variantCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { InputOTP } from 'yp-plus'

const a = ref('')
const b = ref('')
const c = ref('')
const d = ref('')
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 16px">
    <div>
      <div
        style="margin-bottom: 8px; font-size: 13px; color: var(--vp-c-text-2)"
      >
        outlined
      </div>
      <YpInputOTP v-model="a" type="outlined" />
    </div>
    <div>
      <div
        style="margin-bottom: 8px; font-size: 13px; color: var(--vp-c-text-2)"
      >
        filled
      </div>
      <YpInputOTP v-model="b" type="filled" />
    </div>
    <div>
      <div
        style="margin-bottom: 8px; font-size: 13px; color: var(--vp-c-text-2)"
      >
        underlined
      </div>
      <YpInputOTP v-model="c" type="underlined" />
    </div>
    <div>
      <div
        style="margin-bottom: 8px; font-size: 13px; color: var(--vp-c-text-2)"
      >
        borderless（Ant variant）
      </div>
      <YpInputOTP v-model= "d"
variant="borderless" />
    </div>
  </div>
</template>`,
  vue2: `<script>
import { InputOTP } from 'yp-ui'

export default {
  data() {
    return {
    a: '',
    b: '',
    c: '',
    d: '',
    }
  },
}
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 16px">
    <div>
      <div
        style="margin-bottom: 8px; font-size: 13px; color: var(--vp-c-text-2)"
      >
        outlined
      </div>
      <yp-input-otp v-model="a" type="outlined" />
    </div>
    <div>
      <div
        style="margin-bottom: 8px; font-size: 13px; color: var(--vp-c-text-2)"
      >
        filled
      </div>
      <yp-input-otp v-model="b" type="filled" />
    </div>
    <div>
      <div
        style="margin-bottom: 8px; font-size: 13px; color: var(--vp-c-text-2)"
      >
        underlined
      </div>
      <yp-input-otp v-model="c" type="underlined" />
    </div>
    <div>
      <div
        style="margin-bottom: 8px; font-size: 13px; color: var(--vp-c-text-2)"
      >
        borderless（Ant variant）
      </div>
      <yp-input-otp v-model= "d"
variant="borderless" />
    </div>
  </div>
</template>`,
  react: `import { useState } from 'react'
import { InputOTP } from 'yp-react'

export function Demo() {
  const [a, setA] = useState('')
const [b, setB] = useState('')
const [c, setC] = useState('')
const [d, setD] = useState('')
  return (
    <>
      <div style="display: flex; flex-direction: column; gap: 16px">
          <div>
            <div
              style="margin-bottom: 8px; font-size: 13px; color: var(--vp-c-text-2)"
            >
              outlined
            </div>
            <InputOTP value={a} onChange={seta} type="outlined" />
          </div>
          <div>
            <div
              style="margin-bottom: 8px; font-size: 13px; color: var(--vp-c-text-2)"
            >
              filled
            </div>
            <InputOTP value={b} onChange={setb} type="filled" />
          </div>
          <div>
            <div
              style="margin-bottom: 8px; font-size: 13px; color: var(--vp-c-text-2)"
            >
              underlined
            </div>
            <InputOTP value={c} onChange={setc} type="underlined" />
          </div>
          <div>
            <div
              style="margin-bottom: 8px; font-size: 13px; color: var(--vp-c-text-2)"
            >
              borderless（Ant variant）
            </div>
            <InputOTP value={d} onChange={setd} variant="borderless" />
          </div>
        </div>
    </>
  )
}`,
};
export const maskCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { InputOTP } from 'yp-plus'

const value = ref('123')
const custom = ref('456')
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 16px">
    <div>
      <div
        style="margin-bottom: 8px; font-size: 13px; color: var(--vp-c-text-2)"
      >
        mask
      </div>
      <YpInputOTP v-model="value" mask />
      <div style="margin-top: 8px; font-size: 13px; color: var(--vp-c-text-2)">
        值：{{ value }}
      </div>
    </div>
    <div>
      <div
        style="margin-bottom: 8px; font-size: 13px; color: var(--vp-c-text-2)"
      >
        mask="*"（Ant）
      </div>
      <YpInputOTP v-model="custom" mask="*" />
    </div>
  </div>
</template>`,
  vue2: `<script>
import { InputOTP } from 'yp-ui'

export default {
  data() {
    return {
    value: '123',
    custom: '456',
    }
  },
}
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 16px">
    <div>
      <div
        style="margin-bottom: 8px; font-size: 13px; color: var(--vp-c-text-2)"
      >
        mask
      </div>
      <yp-input-otp v-model="value" mask />
      <div style="margin-top: 8px; font-size: 13px; color: var(--vp-c-text-2)">
        值：{{ value }}
      </div>
    </div>
    <div>
      <div
        style="margin-bottom: 8px; font-size: 13px; color: var(--vp-c-text-2)"
      >
        mask="*"（Ant）
      </div>
      <yp-input-otp v-model="custom" mask="*" />
    </div>
  </div>
</template>`,
  react: `import { useState } from 'react'
import { InputOTP } from 'yp-react'

export function Demo() {
  const [value, setValue] = useState('123')
const [custom, setCustom] = useState('456')
  return (
    <>
      <div style="display: flex; flex-direction: column; gap: 16px">
          <div>
            <div
              style="margin-bottom: 8px; font-size: 13px; color: var(--vp-c-text-2)"
            >
              mask
            </div>
            <InputOTP value={value} onChange={setvalue} mask />
            <div style="margin-top: 8px; font-size: 13px; color: var(--vp-c-text-2)">
              值：{{ value }}
            </div>
          </div>
          <div>
            <div
              style="margin-bottom: 8px; font-size: 13px; color: var(--vp-c-text-2)"
            >
              mask="*"（Ant）
            </div>
            <InputOTP value={custom} onChange={setcustom} mask="*" />
          </div>
        </div>
    </>
  )
}`,
};
export const separatorCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { InputOTP } from 'yp-plus'

const a = ref('')
const b = ref('')
const c = ref('')
function dashSep(index: number) { return index === 2 ? '-' : ''
}
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 16px">
    <YpInputOTP v-model="a" separator="/" />
    <YpInputOTP v-model="b" :length="6" :separator="dashSep" />
    <YpInputOTP v-model="c"> <template #separator>•</template> </YpInputOTP>
  </div>
</template>`,
  vue2: `<script>
import { ref } from 'vue'
import { InputOTP } from 'yp-ui'

const a = ref('')
const b = ref('')
const c = ref('')
function dashSep(index: number) { return index === 2 ? '-' : ''
}
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 16px">
    <yp-input-otp v-model="a" separator="/" />
    <yp-input-otp v-model="b" :length="6" :separator="dashSep" />
    <yp-input-otp v-model="c"> <template #separator>•</template> </yp-input-otp>
  </div>
</template>`,
  react: `import { useState } from 'react'
import { InputOTP } from 'yp-react'

export function Demo() {
  const [a, setA] = useState('')
const [b, setB] = useState('')
const [c, setC] = useState('')
function dashSep(index: number) { return index === 2 ? '-' : ''
  }
return (
    <>
      <div style="display: flex; flex-direction: column; gap: 16px">
          <InputOTP value={a} onChange={seta} separator="/" />
          <InputOTP value={b} onChange={setb} length={6} separator={dashSep} />
          <InputOTP value={c} onChange={setc}> <>•</> </InputOTP>
        </div>
    </>
  )
}`,
};
export const validatorCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { InputOTP } from 'yp-plus'

const num = ref('')
const letter = ref('')
const onlyNumber = (ch: string) => /^\\d$/.test(ch)
const onlyLetter = (ch: string) => /^[a-zA-Z]$/.test(ch)
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 16px">
    <div>
      <div
        style="margin-bottom: 8px; font-size: 13px; color: var(--vp-c-text-2)"
      >
        仅数字（validator + inputmode）
      </div>
      <YpInputOTP v-model="num" :validator="onlyNumber" inputmode="numeric" />
    </div>
    <div>
      <div
        style="margin-bottom: 8px; font-size: 13px; color: var(--vp-c-text-2)"
      >
        仅字母（Naive allowInput）
      </div>
      <YpInputOTP v-model="letter" :allow-input="onlyLetter" />
    </div>
  </div>
</template>`,
  vue2: `<script>
import { ref } from 'vue'
import { InputOTP } from 'yp-ui'

const num = ref('')
const letter = ref('')
const onlyNumber = (ch: string) => /^\\d$/.test(ch)
const onlyLetter = (ch: string) => /^[a-zA-Z]$/.test(ch)
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 16px">
    <div>
      <div
        style="margin-bottom: 8px; font-size: 13px; color: var(--vp-c-text-2)"
      >
        仅数字（validator + inputmode）
      </div>
      <yp-input-otp v-model="num" :validator="onlyNumber" inputmode="numeric" />
    </div>
    <div>
      <div
        style="margin-bottom: 8px; font-size: 13px; color: var(--vp-c-text-2)"
      >
        仅字母（Naive allowInput）
      </div>
      <yp-input-otp v-model="letter" :allow-input="onlyLetter" />
    </div>
  </div>
</template>`,
  react: `import { useState } from 'react'
import { InputOTP } from 'yp-react'

export function Demo() {
  const [num, setNum] = useState('')
const [letter, setLetter] = useState('')
const onlyNumber = (ch: string) => /^\\d$/.test(ch)
const onlyLetter = (ch: string) => /^[a-zA-Z]$/.test(ch)
  return (
    <>
      <div style="display: flex; flex-direction: column; gap: 16px">
          <div>
            <div
              style="margin-bottom: 8px; font-size: 13px; color: var(--vp-c-text-2)"
            >
              仅数字（validator + inputmode）
            </div>
            <InputOTP value={num} onChange={setnum} validator={onlyNumber} inputmode="numeric" />
          </div>
          <div>
            <div
              style="margin-bottom: 8px; font-size: 13px; color: var(--vp-c-text-2)"
            >
              仅字母（Naive allowInput）
            </div>
            <InputOTP value={letter} onChange={setletter} allowInput={onlyLetter} />
          </div>
        </div>
    </>
  )
}`,
};
export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { InputOTP } from 'yp-plus'

const disabled = ref('123456')
const readonly = ref('654321')
const status = ref('')
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 16px">
    <div>
      <div
        style="margin-bottom: 8px; font-size: 13px; color: var(--vp-c-text-2)"
      >
        disabled
      </div>
      <YpInputOTP v-model="disabled" disabled />
    </div>
    <div>
      <div
        style="margin-bottom: 8px; font-size: 13px; color: var(--vp-c-text-2)"
      >
        readonly
      </div>
      <YpInputOTP v-model="readonly" readonly />
    </div>
    <div>
      <div
        style="margin-bottom: 8px; font-size: 13px; color: var(--vp-c-text-2)"
      >
        size / status
      </div>
      <div style="display: flex; flex-direction: column; gap: 12px">
        <YpInputOTP v-model="status" size="sm" status="error" />
        <YpInputOTP v-model="status" size="lg" status="warning" />
      </div>
    </div>
  </div>
</template>`,
  vue2: `<script>
import { InputOTP } from 'yp-ui'

export default {
  data() {
    return {
    disabled: '123456',
    readonly: '654321',
    status: '',
    }
  },
}
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 16px">
    <div>
      <div
        style="margin-bottom: 8px; font-size: 13px; color: var(--vp-c-text-2)"
      >
        disabled
      </div>
      <yp-input-otp v-model="disabled" disabled />
    </div>
    <div>
      <div
        style="margin-bottom: 8px; font-size: 13px; color: var(--vp-c-text-2)"
      >
        readonly
      </div>
      <yp-input-otp v-model="readonly" readonly />
    </div>
    <div>
      <div
        style="margin-bottom: 8px; font-size: 13px; color: var(--vp-c-text-2)"
      >
        size / status
      </div>
      <div style="display: flex; flex-direction: column; gap: 12px">
        <yp-input-otp v-model="status" size="sm" status="error" />
        <yp-input-otp v-model="status" size="lg" status="warning" />
      </div>
    </div>
  </div>
</template>`,
  react: `import { useState } from 'react'
import { InputOTP } from 'yp-react'

export function Demo() {
  const [disabled, setDisabled] = useState('123456')
const [readonly, setReadonly] = useState('654321')
const [status, setStatus] = useState('')
  return (
    <>
      <div style="display: flex; flex-direction: column; gap: 16px">
          <div>
            <div
              style="margin-bottom: 8px; font-size: 13px; color: var(--vp-c-text-2)"
            >
              disabled
            </div>
            <InputOTP value={disabled} onChange={setdisabled} disabled />
          </div>
          <div>
            <div
              style="margin-bottom: 8px; font-size: 13px; color: var(--vp-c-text-2)"
            >
              readonly
            </div>
            <InputOTP value={readonly} onChange={setreadonly} readonly />
          </div>
          <div>
            <div
              style="margin-bottom: 8px; font-size: 13px; color: var(--vp-c-text-2)"
            >
              size / status
            </div>
            <div style="display: flex; flex-direction: column; gap: 12px">
              <InputOTP value={status} onChange={setstatus} size="sm" status="error" />
              <InputOTP value={status} onChange={setstatus} size="lg" status="warning" />
            </div>
          </div>
        </div>
    </>
  )
}`,
};
