import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { InputNumber } from 'yp-plus'

const n = ref(3)
</script>

<template>
  <div class="demo-col">
    <YpInputNumber v-model="n" :min="0" :max="10" />
    <YpInputNumber v-model="n" size="sm" :min="0" :max="10" />
    <YpInputNumber v-model="n" size="lg" :min="0" :max="10" />
    <YpInputNumber v-model="n" disabled />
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
import { InputNumber } from 'yp-ui'

export default {
  data() {
    return {
    n: 3,
    }
  },
}
</script>

<template>
  <div class="demo-col">
    <yp-input-number v-model="n" :min="0" :max="10" />
    <yp-input-number v-model="n" size="sm" :min="0" :max="10" />
    <yp-input-number v-model="n" size="lg" :min="0" :max="10" />
    <yp-input-number v-model="n" disabled />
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
import { InputNumber } from 'yp-react'

export function Demo() {
  const [n, setN] = useState(3)
  return (
    <>
      <div className="demo-col">
          <InputNumber value={n} onChange={setn} min={0} max={10} />
          <InputNumber value={n} onChange={setn} size="sm" min={0} max={10} />
          <InputNumber value={n} onChange={setn} size="lg" min={0} max={10} />
          <InputNumber value={n} onChange={setn} disabled />
        </div>
    </>
  )
}`,
};
export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { InputNumber } from 'yp-plus'

const precise = ref(1.2)
const plain = ref(5)
const money = ref(1280)
</script>

<template>
  <div class="demo-col">
    <YpInputNumber v-model="precise" :step="0.1" :precision="1" />
    <YpInputNumber v-model="plain" :controls="false" placeholder="无控制钮" />
    <YpInputNumber v-model="money" clearable>
      <template #prefix>¥</template>
    </YpInputNumber>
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
import { InputNumber } from 'yp-ui'

export default {
  data() {
    return {
    precise: 1.2)
const plain = ref(5)
const money = ref(1280,
    }
  },
}
</script>

<template>
  <div class="demo-col">
    <yp-input-number v-model="precise" :step="0.1" :precision="1" />
    <yp-input-number v-model="plain" :controls="false" placeholder="无控制钮" />
    <yp-input-number v-model="money" clearable>
      <template #prefix>¥</template>
    </yp-input-number>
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
import { InputNumber } from 'yp-react'

export function Demo() {
  const [precise, setPrecise] = useState(1.2)
const [plain, setPlain] = useState(5)
const [money, setMoney] = useState(1280)
  return (
    <>
      <div className="demo-col">
          <InputNumber value={precise} onChange={setprecise} step={0.1} precision={1} />
          <InputNumber value={plain} onChange={setplain} controls={false} placeholder="无控制钮" />
          <InputNumber value={money} onChange={setmoney} clearable>
            <>¥</>
          </InputNumber>
        </div>
    </>
  )
}`,
};
export const themeCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { InputNumber } from 'yp-plus'

const a = ref(2)
const b = ref(2)
const c = ref(2)
</script>

<template>
  <div class="demo-col">
    <YpInputNumber v-model="a" theme="column" />
    <YpInputNumber v-model="b" theme="row" />
    <YpInputNumber v-model="c" theme="normal" placeholder="normal" />
    <YpInputNumber v-model="a" round />
    <YpInputNumber v-model= "a"
variant="filled" />
    <YpInputNumber
      v-model="a"
      status="danger"
      tips="超出范围"
      :min="0"
      :max="5"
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
import { InputNumber } from 'yp-ui'

export default {
  data() {
    return {
    a: 2,
    b: 2,
    c: 2,
    }
  },
}
</script>

<template>
  <div class="demo-col">
    <yp-input-number v-model="a" theme="column" />
    <yp-input-number v-model="b" theme="row" />
    <yp-input-number v-model="c" theme="normal" placeholder="normal" />
    <yp-input-number v-model="a" round />
    <yp-input-number v-model= "a"
variant="filled" />
    <yp-input-number
      v-model="a"
      status="danger"
      tips="超出范围"
      :min="0"
      :max="5"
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
import { InputNumber } from 'yp-react'

export function Demo() {
  const [a, setA] = useState(2)
const [b, setB] = useState(2)
const [c, setC] = useState(2)
  return (
    <>
      <div className="demo-col">
          <InputNumber value={a} onChange={seta} theme="column" />
          <InputNumber value={b} onChange={setb} theme="row" />
          <InputNumber value={c} onChange={setc} theme="normal" placeholder="normal" />
          <InputNumber value={a} onChange={seta} round />
          <InputNumber value={a} onChange={seta} variant="filled" />
          <InputNumber
            value={a} onChange={seta}
            status="danger"
            tips="超出范围"
            min={0}
            max={5} />
        </div>
    </>
  )
}`,
};
