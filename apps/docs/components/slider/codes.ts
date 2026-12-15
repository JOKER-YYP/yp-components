import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Slider } from 'yp-plus'

const val = ref(40)
</script>

<template><YpSlider v-model="val" style="max-width: 320px" /></template>`,
  vue2: `<script>
import { Slider } from 'yp-ui'

export default {
  data() {
    return {
    val: 40,
    }
  },
}
</script>

<template><yp-slider v-model="val" style="max-width: 320px" /></template>`,
  react: `import { useState } from 'react'
import { Slider } from 'yp-react'

export function Demo() {
  const [val, setVal] = useState(40)
  return (
    <>
      <Slider value={val} onChange={setval} style={{ width: 320 }} />
    </>
  )
}`,
};
export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Slider } from 'yp-plus'

const val = ref(20)
const withStops = ref(30)
</script>

<template>
  <div class="demo-col">
    <YpSlider v-model="val" :min="10" :max="50" :step="5" block />
    <YpSlider v-model="withStops" :step="10" show-stops block />
    <YpSlider :model-value="30" disabled style="max-width: 320px" />
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
  max-width: 360px;
}
</style>`,
  vue2: `<script>
import { Slider } from 'yp-ui'

export default {
  data() {
    return {
    val: 20)
const withStops = ref(30,
    }
  },
}
</script>

<template>
  <div class="demo-col">
    <yp-slider v-model="val" :min="10" :max="50" :step="5" block />
    <yp-slider v-model="withStops" :step="10" show-stops block />
    <yp-slider :model-value="30" disabled style="max-width: 320px" />
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
  max-width: 360px;
}
</style>`,
  react: `import { useState } from 'react'
import { Slider } from 'yp-react'

export function Demo() {
  const [val, setVal] = useState(20)
const [withStops, setWithStops] = useState(30)
  return (
    <>
      <div className="demo-col">
          <Slider value={val} onChange={setval} min={10} max={50} step={5} block />
          <Slider value={withStops} onChange={setwithStops} step={10} show-stops block />
          <Slider modelValue={30} disabled style={{ width: 320 }} />
        </div>
    </>
  )
}`,
};
export const rangeCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Slider } from 'yp-plus'

const val = ref([20, 60])
</script>

<template>
  <div class="demo-col">
    <YpSlider v-model="val" range style="max-width: 360px" />
    <p class="demo-hint">当前：{{ val[0] }} — {{ val[1] }}</p>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
  max-width: 400px;
}
.demo-hint {
  margin: 0;
  font-size: 13px;
  color: var(--vp-c-text-2);
}
</style>`,
  vue2: `<script>
import { Slider } from 'yp-ui'

export default {
  data() {
    return {
    val: [20, 60],
    }
  },
}
</script>

<template>
  <div class="demo-col">
    <yp-slider v-model="val" range style="max-width: 360px" />
    <p class="demo-hint">当前：{{ val[0] }} — {{ val[1] }}</p>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
  max-width: 400px;
}
.demo-hint {
  margin: 0;
  font-size: 13px;
  color: var(--vp-c-text-2);
}
</style>`,
  react: `import { useState } from 'react'
import { Slider } from 'yp-react'

export function Demo() {
  const [val, setVal] = useState([20, 60])
  return (
    <>
      <div className="demo-col">
          <Slider value={val} onChange={setval} range style={{ width: 360 }} />
          <p className="demo-hint">当前：{{ val[0] }} — {{ val[1] }}</p>
        </div>
    </>
  )
}`,
};
export const verticalCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Slider } from 'yp-plus'

const a = ref(40)
const b = ref([20, 70])
</script>

<template>
  <div class="demo-row">
    <YpSlider v-model="a" vertical :height="200" />
    <YpSlider v-model="b" vertical range :height="200" show-stops />
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  gap: 56px;
  align-items: flex-start;
  padding: 8px 16px;
}
</style>`,
  vue2: `<script>
import { Slider } from 'yp-ui'

export default {
  data() {
    return {
    a: 40,
    b: [20, 70],
    }
  },
}
</script>

<template>
  <div class="demo-row">
    <yp-slider v-model="a" vertical :height="200" />
    <yp-slider v-model="b" vertical range :height="200" show-stops />
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  gap: 56px;
  align-items: flex-start;
  padding: 8px 16px;
}
</style>`,
  react: `import { useState } from 'react'
import { Slider } from 'yp-react'

export function Demo() {
  const [a, setA] = useState(40)
const [b, setB] = useState([20, 70])
  return (
    <>
      <div className="demo-row">
          <Slider value={a} onChange={seta} vertical height={200} />
          <Slider value={b} onChange={setb} vertical range height={200} show-stops />
        </div>
    </>
  )
}`,
};
export const marksCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Slider } from 'yp-plus'

const val = ref(37)
const marks = { 0: '0°C', 26: '26°C', 37: '37°C', 100: '100°C',
}
</script>

<template>
  <div class="demo-col">
    <YpSlider
      v-model="val"
      :marks="marks"
      :format-tooltip="(v) => \`\${v}°C\`"
      style="max-width: 420px"
    />
  </div>
</template>

<style scoped>
.demo-col {
  width: 100%;
  max-width: 460px;
  padding-bottom: 28px;
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Slider } from 'yp-ui'

const val = ref(37)
const marks = { 0: '0°C', 26: '26°C', 37: '37°C', 100: '100°C',
}
</script>

<template>
  <div class="demo-col">
    <yp-slider
      v-model="val"
      :marks="marks"
      :format-tooltip="(v) => \`\${v}°C\`"
      style="max-width: 420px"
    />
  </div>
</template>

<style scoped>
.demo-col {
  width: 100%;
  max-width: 460px;
  padding-bottom: 28px;
}
</style>`,
  react: `import { useState } from 'react'
import { Slider } from 'yp-react'

export function Demo() {
  const [val, setVal] = useState(37)
const marks = { 0: '0°C', 26: '26°C', 37: '37°C', 100: '100°C',
  }
return (
    <>
      <div className="demo-col">
          <Slider
            value={val} onChange={setval}
            marks={marks}
            :format-tooltip="(v) => \`\${v}°C\`"
            style="max-width: 420px"
          />
        </div>
    </>
  )
}`,
};
export const inputCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Slider } from 'yp-plus'

const val = ref(40)
</script>

<template>
  <YpSlider
    v-model="val"
    show-input
    :format-tooltip="(v) => \`\${v}%\`"
    style="max-width: 360px"
  />
</template>`,
  vue2: `<script>
import { Slider } from 'yp-ui'

export default {
  data() {
    return {
    val: 40,
    }
  },
}
</script>

<template>
  <yp-slider
    v-model="val"
    show-input
    :format-tooltip="(v) => \`\${v}%\`"
    style="max-width: 360px"
  />
</template>`,
  react: `import { useState } from 'react'
import { Slider } from 'yp-react'

export function Demo() {
  const [val, setVal] = useState(40)
  return (
    <>
      <Slider
          value={val} onChange={setval}
          show-input
          :format-tooltip="(v) => \`\${v}%\`"
          style="max-width: 360px"
        />
    </>
  )
}`,
};
