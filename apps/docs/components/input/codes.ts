import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Input } from 'yp-plus'

const val = ref('Hello YP')
</script>

<template>
  <div class="demo-col">
    <YpInput v-model="val" placeholder="请输入" clearable />
    <YpInput v-model="val" size="sm" placeholder="小尺寸" clearable />
    <YpInput v-model="val" size="lg" placeholder="大尺寸" clearable />
    <YpInput v-model="val" disabled placeholder="禁用" />
    <YpInput v-model="val" readonly placeholder="只读" />
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
  width: 100%;
  max-width: 360px;
}
.demo-col :deep(.yp-input-wrap) {
  width: 100%;
}
</style>`,
  vue2: `<script>
import { Input } from 'yp-ui'

export default {
  data() {
    return {
    val: 'Hello YP',
    }
  },
}
</script>

<template>
  <div class="demo-col">
    <yp-input v-model="val" placeholder="请输入" clearable />
    <yp-input v-model="val" size="sm" placeholder="小尺寸" clearable />
    <yp-input v-model="val" size="lg" placeholder="大尺寸" clearable />
    <yp-input v-model="val" disabled placeholder="禁用" />
    <yp-input v-model="val" readonly placeholder="只读" />
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
  width: 100%;
  max-width: 360px;
}
.demo-col :deep(.yp-input-wrap) {
  width: 100%;
}
</style>`,
  react: `import { useState } from 'react'
import { Input } from 'yp-react'

export function Demo() {
  const [val, setVal] = useState('Hello YP')
  return (
    <>
      <div className="demo-col">
          <Input value={val} onChange={setval} placeholder="请输入" clearable />
          <Input value={val} onChange={setval} size="sm" placeholder="小尺寸" clearable />
          <Input value={val} onChange={setval} size="lg" placeholder="大尺寸" clearable />
          <Input value={val} onChange={setval} disabled placeholder="禁用" />
          <Input value={val} onChange={setval} readonly placeholder="只读" />
        </div>
    </>
  )
}`,
};
export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Input } from 'yp-plus'

const pwd = ref('secret')
const area = ref('多行文本')
const auto = ref('自适应高度\\n第二行')
</script>

<template>
  <div class="demo-col">
    <YpInput
      v-model="pwd"
      type="password"
      show-password
      placeholder="密码"
      clearable
    />
    <YpInput
      v-model="area"
      type="textarea"
      :rows="3"
      show-count
      :maxlength="100"
      placeholder="多行输入"
    />
    <YpInput
      v-model="auto"
      type="textarea"
      :autosize="{ minRows: 2, maxRows: 5 }"
      placeholder="autosize"
    />
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
  width: 100%;
  max-width: 360px;
}
.demo-col :deep(.yp-input-wrap) {
  width: 100%;
}
</style>`,
  vue2: `<script>
import { Input } from 'yp-ui'

export default {
  data() {
    return {
    pwd: 'secret')
const area = ref('多行文本')
const auto = ref('自适应高度\\n第二行',
    }
  },
}
</script>

<template>
  <div class="demo-col">
    <yp-input
      v-model="pwd"
      type="password"
      show-password
      placeholder="密码"
      clearable
    />
    <yp-input
      v-model="area"
      type="textarea"
      :rows="3"
      show-count
      :maxlength="100"
      placeholder="多行输入"
    />
    <yp-input
      v-model="auto"
      type="textarea"
      :autosize="{ minRows: 2, maxRows: 5 }"
      placeholder="autosize"
    />
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
  width: 100%;
  max-width: 360px;
}
.demo-col :deep(.yp-input-wrap) {
  width: 100%;
}
</style>`,
  react: `import { useState } from 'react'
import { Input } from 'yp-react'

export function Demo() {
  const [pwd, setPwd] = useState('secret')
const [area, setArea] = useState('多行文本')
const [auto, setAuto] = useState('自适应高度\\n第二行')
  return (
    <>
      <div className="demo-col">
          <Input
            value={pwd} onChange={setpwd}
            type="password"
            show-password
            placeholder="密码"
            clearable />
          <Input
            value={area} onChange={setarea}
            type="textarea"
            rows={3}
            show-count
            maxlength={100}
            placeholder="多行输入" />
          <Input
            value={auto} onChange={setauto}
            type="textarea"
            autosize={{ minRows: 2, maxRows: 5 }}
            placeholder="autosize" />
        </div>
    </>
  )
}`,
};
export const variantCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Input } from 'yp-plus'

const a = ref('')
const b = ref('')
const c = ref('')
const d = ref('')
const e = ref('提示文案')
</script>

<template>
  <div class="demo-col">
    <YpInput v-model= "a"
variant="outlined" placeholder="outlined" clearable />
    <YpInput v-model= "b"
variant="filled" placeholder="filled" clearable />
    <YpInput
      v-model="c"
      variant="borderless"
      placeholder="borderless"
      clearable
    />
    <YpInput
      v-model="d"
      variant="underlined"
      placeholder="underlined"
      clearable
    />
    <YpInput v-model="a" round placeholder="圆形 round" clearable />
    <YpInput v-model="a" loading placeholder="加载中" />
    <YpInput v-model="a" align="center" placeholder="居中对齐" />
    <YpInput v-model="e" status="danger" tips="请输入正确内容" clearable />
    <YpInput v-model="e" status="warning" tips="注意格式" />
    <YpInput v-model="e" status="success" tips="校验通过" />
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
  width: 100%;
  max-width: 360px;
}
.demo-col :deep(.yp-input-wrap) {
  width: 100%;
}
</style>`,
  vue2: `<script>
import { Input } from 'yp-ui'

export default {
  data() {
    return {
    a: '',
    b: '',
    c: '',
    d: '',
    e: '提示文案',
    }
  },
}
</script>

<template>
  <div class="demo-col">
    <yp-input v-model= "a"
variant="outlined" placeholder="outlined" clearable />
    <yp-input v-model= "b"
variant="filled" placeholder="filled" clearable />
    <yp-input
      v-model="c"
      variant="borderless"
      placeholder="borderless"
      clearable
    />
    <yp-input
      v-model="d"
      variant="underlined"
      placeholder="underlined"
      clearable
    />
    <yp-input v-model="a" round placeholder="圆形 round" clearable />
    <yp-input v-model="a" loading placeholder="加载中" />
    <yp-input v-model="a" align="center" placeholder="居中对齐" />
    <yp-input v-model="e" status="danger" tips="请输入正确内容" clearable />
    <yp-input v-model="e" status="warning" tips="注意格式" />
    <yp-input v-model="e" status="success" tips="校验通过" />
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
  width: 100%;
  max-width: 360px;
}
.demo-col :deep(.yp-input-wrap) {
  width: 100%;
}
</style>`,
  react: `import { useState } from 'react'
import { Input } from 'yp-react'

export function Demo() {
  const [a, setA] = useState('')
const [b, setB] = useState('')
const [c, setC] = useState('')
const [d, setD] = useState('')
const [e, setE] = useState('提示文案')
  return (
    <>
      <div className="demo-col">
          <Input value={a} onChange={seta} variant="outlined" placeholder="outlined" clearable />
          <Input value={b} onChange={setb} variant="filled" placeholder="filled" clearable />
          <Input
            value={c} onChange={setc}
            variant="borderless"
            placeholder="borderless"
            clearable />
          <Input
            value={d} onChange={setd}
            variant="underlined"
            placeholder="underlined"
            clearable />
          <Input value={a} onChange={seta} round placeholder="圆形 round" clearable />
          <Input value={a} onChange={seta}
loading placeholder="加载中" />
          <Input value={a} onChange={seta} align="center" placeholder="居中对齐" />
          <Input value={e} onChange={sete} status="danger" tips="请输入正确内容" clearable />
          <Input value={e} onChange={sete} status="warning" tips="注意格式" />
          <Input value={e} onChange={sete} status="success" tips="校验通过" />
        </div>
    </>
  )
}`,
};
export const addonCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Input } from 'yp-plus'

const val = ref('')
const url = ref('yp-ui.com')
</script>

<template>
  <div class="demo-col">
    <YpInput v-model="val" placeholder="前后缀图标" clearable>
      <template #prefix>🔍</template> <template #suffix>元</template>
    </YpInput>
    <YpInput v-model="url" placeholder="域名">
      <template #prepend>https://</template> <template #append>.com</template>
    </YpInput>
    <YpInput v-model="val" placeholder="组合 addon" clearable>
      <template #addonBefore>http://</template>
      <template #addonAfter>Go</template>
    </YpInput>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
  width: 100%;
  max-width: 420px;
}
.demo-col :deep(.yp-input-wrap) {
  width: 100%;
}
</style>`,
  vue2: `<script>
import { Input } from 'yp-ui'

export default {
  data() {
    return {
    val: '',
    url: 'yp-ui.com',
    }
  },
}
</script>

<template>
  <div class="demo-col">
    <yp-input v-model="val" placeholder="前后缀图标" clearable>
      <template #prefix>🔍</template> <template #suffix>元</template>
    </yp-input>
    <yp-input v-model="url" placeholder="域名">
      <template #prepend>https://</template> <template #append>.com</template>
    </yp-input>
    <yp-input v-model="val" placeholder="组合 addon" clearable>
      <template #addonBefore>http://</template>
      <template #addonAfter>Go</template>
    </yp-input>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
  width: 100%;
  max-width: 420px;
}
.demo-col :deep(.yp-input-wrap) {
  width: 100%;
}
</style>`,
  react: `import { useState } from 'react'
import { Input } from 'yp-react'

export function Demo() {
  const [val, setVal] = useState('')
const [url, setUrl] = useState('yp-ui.com')
  return (
    <>
      <div className="demo-col">
          <Input value={val} onChange={setval} placeholder="前后缀图标" clearable>
            <>🔍</> <>元</>
          </Input>
          <Input value={url} onChange={seturl} placeholder="域名">
            <>https://</> <>.com</>
          </Input>
          <Input value={val} onChange={setval} placeholder="组合 addon" clearable>
            <>http://</>
            <>Go</>
          </Input>
        </div>
    </>
  )
}`,
};
