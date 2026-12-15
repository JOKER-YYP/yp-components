import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Input, InputAdornment } from 'yp-plus'

const a = ref('')
const b = ref('')
const c = ref('example')
</script>

<template>
  <div
    style="display: flex; flex-direction: column; gap: 16px; max-width: 420px"
  >
    <YpInputAdornment prepend="http://">
      <YpInput v-model="a" placeholder="请输入域名" block />
    </YpInputAdornment>
    <YpInputAdornment append=".com">
      <YpInput v-model="b" placeholder="请输入内容" block />
    </YpInputAdornment>
    <YpInputAdornment prepend="http://" append=".com">
      <YpInput v-model="c" placeholder="请输入域名" block />
    </YpInputAdornment>
  </div>
</template>`,
  vue2: `<script>
import { Input, InputAdornment } from 'yp-ui'

export default {
  data() {
    return {
    a: '',
    b: '',
    c: 'example',
    }
  },
}
</script>

<template>
  <div
    style="display: flex; flex-direction: column; gap: 16px; max-width: 420px"
  >
    <yp-input-adornment prepend="http://">
      <yp-input v-model="a" placeholder="请输入域名" block />
    </yp-input-adornment>
    <yp-input-adornment append=".com">
      <yp-input v-model="b" placeholder="请输入内容" block />
    </yp-input-adornment>
    <yp-input-adornment prepend="http://" append=".com">
      <yp-input v-model="c" placeholder="请输入域名" block />
    </yp-input-adornment>
  </div>
</template>`,
  react: `import { useState } from 'react'
import { Input, InputAdornment } from 'yp-react'

export function Demo() {
  const [a, setA] = useState('')
const [b, setB] = useState('')
const [c, setC] = useState('example')
  return (
    <>
      <div
          style="display: flex; flex-direction: column; gap: 16px; max-width: 420px"
        >
          <InputAdornment prepend="http://">
            <Input value={a} onChange={seta} placeholder="请输入域名" block />
          </InputAdornment>
          <InputAdornment append=".com">
            <Input value={b} onChange={setb} placeholder="请输入内容" block />
          </InputAdornment>
          <InputAdornment prepend="http://" append=".com">
            <Input value={c} onChange={setc} placeholder="请输入域名" block />
          </InputAdornment>
        </div>
    </>
  )
}`,
};
export const aliasCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Input, InputAdornment } from 'yp-plus'

const q = ref('')
const amount = ref('128')
</script>

<template>
  <div
    style="display: flex; flex-direction: column; gap: 16px; max-width: 420px"
  >
    <YpInputAdornment addon-before="Https://" addon-after=".cn" block>
      <YpInput v-model="q" placeholder="别名 addonBefore / addonAfter" block />
    </YpInputAdornment>
    <YpInputAdornment block>
      <template #prepend>¥</template>
      <YpInput v-model="amount" placeholder="金额" block />
      <template #append>元</template>
    </YpInputAdornment>
  </div>
</template>`,
  vue2: `<script>
import { Input, InputAdornment } from 'yp-ui'

export default {
  data() {
    return {
    q: '',
    amount: '128',
    }
  },
}
</script>

<template>
  <div
    style="display: flex; flex-direction: column; gap: 16px; max-width: 420px"
  >
    <yp-input-adornment addon-before="Https://" addon-after=".cn" block>
      <yp-input v-model="q" placeholder="别名 addonBefore / addonAfter" block />
    </yp-input-adornment>
    <yp-input-adornment block>
      <template #prepend>¥</template>
      <yp-input v-model="amount" placeholder="金额" block />
      <template #append>元</template>
    </yp-input-adornment>
  </div>
</template>`,
  react: `import { useState } from 'react'
import { Input, InputAdornment } from 'yp-react'

export function Demo() {
  const [q, setQ] = useState('')
const [amount, setAmount] = useState('128')
  return (
    <>
      <div
          style="display: flex; flex-direction: column; gap: 16px; max-width: 420px"
        >
          <InputAdornment addonBefore="Https://" addonAfter=".cn" block>
            <Input value={q} onChange={setq} placeholder="别名 addonBefore / addonAfter" block />
          </InputAdornment>
          <InputAdornment block>
            <>¥</>
            <Input value={amount} onChange={setamount} placeholder="金额" block />
            <>元</>
          </InputAdornment>
        </div>
    </>
  )
}`,
};
export const sizeCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Input, InputAdornment } from 'yp-plus'

const v = ref('')
</script>

<template>
  <div
    style="display: flex; flex-direction: column; gap: 16px; max-width: 420px"
  >
    <YpInputAdornment prepend="http://" append=".com" size="lg" block>
      <YpInput v-model="v" size="lg" placeholder="大尺寸" block />
    </YpInputAdornment>
    <YpInputAdornment prepend="http://" append=".com" block>
      <YpInput v-model="v" placeholder="默认" block />
    </YpInputAdornment>
    <YpInputAdornment prepend="http://" append=".com" size="sm" block>
      <YpInput v-model="v" size="sm" placeholder="小尺寸" block />
    </YpInputAdornment>
  </div>
</template>`,
  vue2: `<script>
import { Input, InputAdornment } from 'yp-ui'

export default {
  data() {
    return {
    v: '',
    }
  },
}
</script>

<template>
  <div
    style="display: flex; flex-direction: column; gap: 16px; max-width: 420px"
  >
    <yp-input-adornment prepend="http://" append=".com" size="lg" block>
      <yp-input v-model="v" size="lg" placeholder="大尺寸" block />
    </yp-input-adornment>
    <yp-input-adornment prepend="http://" append=".com" block>
      <yp-input v-model="v" placeholder="默认" block />
    </yp-input-adornment>
    <yp-input-adornment prepend="http://" append=".com" size="sm" block>
      <yp-input v-model="v" size="sm" placeholder="小尺寸" block />
    </yp-input-adornment>
  </div>
</template>`,
  react: `import { useState } from 'react'
import { Input, InputAdornment } from 'yp-react'

export function Demo() {
  const [v, setV] = useState('')
  return (
    <>
      <div
          style="display: flex; flex-direction: column; gap: 16px; max-width: 420px"
        >
          <InputAdornment prepend="http://" append=".com" size="lg" block>
            <Input value={v} onChange={setv} size="lg" placeholder="大尺寸" block />
          </InputAdornment>
          <InputAdornment prepend="http://" append=".com" block>
            <Input value={v} onChange={setv} placeholder="默认" block />
          </InputAdornment>
          <InputAdornment prepend="http://" append=".com" size="sm" block>
            <Input value={v} onChange={setv} size="sm" placeholder="小尺寸" block />
          </InputAdornment>
        </div>
    </>
  )
}`,
};
export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Input, InputAdornment, Select } from 'yp-plus'

const a = ref('demo')
const b = ref('')
const protocol = ref('https://')
</script>

<template>
  <div
    style="display: flex; flex-direction: column; gap: 16px; max-width: 480px"
  >
    <YpInputAdornment prepend="http://" append=".com" disabled block>
      <YpInput v-model="a" disabled placeholder="禁用" block />
    </YpInputAdornment>
    <YpInputAdornment prepend="¥" append="CNY" status="error" block>
      <YpInput v-model="b" status="error" placeholder="校验错误" block />
    </YpInputAdornment>
    <YpInputAdornment borderless prepend="搜" block>
      <YpInput v-model="b" borderless placeholder="无边框" block />
    </YpInputAdornment>
    <YpInputAdornment block>
      <template #prepend>
        <YpSelect
          v-model="protocol"
          :options="[
            { label: 'http://', value: 'http://' },
            { label: 'https://', value: 'https://' },
          ]"
          style="width: 108px"
        />
      </template>
      <YpInput v-model="a" placeholder="带下拉装饰" block />
      <template #append>.com</template>
    </YpInputAdornment>
  </div>
</template>`,
  vue2: `<script>
import { Input, InputAdornment, Select } from 'yp-ui'

export default {
  data() {
    return {
    a: 'demo',
    b: '',
    protocol: 'https://',
    }
  },
}
</script>

<template>
  <div
    style="display: flex; flex-direction: column; gap: 16px; max-width: 480px"
  >
    <yp-input-adornment prepend="http://" append=".com" disabled block>
      <yp-input v-model="a" disabled placeholder="禁用" block />
    </yp-input-adornment>
    <yp-input-adornment prepend="¥" append="CNY" status="error" block>
      <yp-input v-model="b" status="error" placeholder="校验错误" block />
    </yp-input-adornment>
    <yp-input-adornment borderless prepend="搜" block>
      <yp-input v-model="b" borderless placeholder="无边框" block />
    </yp-input-adornment>
    <yp-input-adornment block>
      <template #prepend>
        <yp-select
          v-model="protocol"
          :options="[
            { label: 'http://', value: 'http://' },
            { label: 'https://', value: 'https://' },
          ]"
          style="width: 108px"
        />
      </template>
      <yp-input v-model="a" placeholder="带下拉装饰" block />
      <template #append>.com</template>
    </yp-input-adornment>
  </div>
</template>`,
  react: `import { useState } from 'react'
import { Input, InputAdornment, Select } from 'yp-react'

export function Demo() {
  const [a, setA] = useState('demo')
const [b, setB] = useState('')
const [protocol, setProtocol] = useState('https://')
  return (
    <>
      <div
          style="display: flex; flex-direction: column; gap: 16px; max-width: 480px"
        >
          <InputAdornment prepend="http://" append=".com" disabled block>
            <Input value={a} onChange={seta} disabled placeholder="禁用" block />
          </InputAdornment>
          <InputAdornment prepend="¥" append="CNY" status="error" block>
            <Input value={b} onChange={setb} status="error" placeholder="校验错误" block />
          </InputAdornment>
          <InputAdornment borderless prepend="搜" block>
            <Input value={b} onChange={setb} borderless placeholder="无边框" block />
          </InputAdornment>
          <InputAdornment block>
            <>
              <Select
                value={protocol} onChange={setprotocol}
                options={[
                  { label: 'http://', value: 'http://' },
                  { label: 'https://', value: 'https://' },
                ]}
                style={{ width: 108 }} />
            </>
            <Input value={a} onChange={seta} placeholder="带下拉装饰" block />
            <>.com</>
          </InputAdornment>
        </div>
    </>
  )
}`,
};
