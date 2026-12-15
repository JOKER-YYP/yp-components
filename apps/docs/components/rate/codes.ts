import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Rate } from 'yp-plus'

const score = ref(3)
</script>

<template><YpRate v-model="score" /></template>`,
  vue2: `<script>
import { Rate } from 'yp-ui'

export default {
  data() {
    return {
    score: 3,
    }
  },
}
</script>

<template><yp-rate v-model="score" /></template>`,
  react: `import { useState } from 'react'
import { Rate } from 'yp-react'

export function Demo() {
  const [score, setScore] = useState(3)
  return (
    <>
      <Rate value={score} onChange={setscore} />
    </>
  )
}`,
};
export const sizeCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Rate } from 'yp-plus'

const large = ref(0)
const medium = ref(0)
const small = ref(0)
</script>

<template>
  <div class="demo-col">
    <YpRate v-model="large" size="large" />
    <YpRate v-model="medium" size="middle" />
    <YpRate v-model="small" size="small" />
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
  align-items: flex-start;
}
</style>`,
  vue2: `<script>
import { Rate } from 'yp-ui'

export default {
  data() {
    return {
    large: 0,
    medium: 0,
    small: 0,
    }
  },
}
</script>

<template>
  <div class="demo-col">
    <yp-rate v-model="large" size="large" />
    <yp-rate v-model="medium" size="middle" />
    <yp-rate v-model="small" size="small" />
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
  align-items: flex-start;
}
</style>`,
  react: `import { useState } from 'react'
import { Rate } from 'yp-react'

export function Demo() {
  const [large, setLarge] = useState(0)
const [medium, setMedium] = useState(0)
const [small, setSmall] = useState(0)
  return (
    <>
      <div className="demo-col">
          <Rate value={large} onChange={setlarge} size="large" />
          <Rate value={medium} onChange={setmedium} size="middle" />
          <Rate value={small} onChange={setsmall} size="small" />
        </div>
    </>
  )
}`,
};
export const halfCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Rate } from 'yp-plus'

const score = ref(2.5)
</script>

<template>
  <div class="demo-col">
    <YpRate v-model="score" allow-half clearable />
    <p class="demo-hint">当前：{{ score }}（再次点击同值可清空）</p>
    <YpRate :model-value="4" disabled />
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}
.demo-hint {
  margin: 0;
  font-size: 13px;
  color: var(--vp-c-text-2);
}
</style>`,
  vue2: `<script>
import { Rate } from 'yp-ui'

export default {
  data() {
    return {
    score: 2.5,
    }
  },
}
</script>

<template>
  <div class="demo-col">
    <yp-rate v-model="score" allow-half clearable />
    <p class="demo-hint">当前：{{ score }}（再次点击同值可清空）</p>
    <yp-rate :model-value="4" disabled />
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}
.demo-hint {
  margin: 0;
  font-size: 13px;
  color: var(--vp-c-text-2);
}
</style>`,
  react: `import { useState } from 'react'
import { Rate } from 'yp-react'

export function Demo() {
  const [score, setScore] = useState(2.5)
  return (
    <>
      <div className="demo-col">
          <Rate value={score} onChange={setscore} allow-half clearable />
          <p className="demo-hint">当前：{{ score }}（再次点击同值可清空）</p>
          <Rate modelValue={4} disabled />
        </div>
    </>
  )
}`,
};
export const textCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Rate } from 'yp-plus'

const score = ref(3)
const score2 = ref(3.5)
</script>

<template>
  <div class="demo-col">
    <YpRate
      v-model="score"
      show-text
      :texts="['极差', '失望', '一般', '满意', '惊喜']"
    />
    <YpRate
      v-model="score2"
      allow-half
      show-score
      score-template="{value} 分"
    />
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
  align-items: flex-start;
}
</style>`,
  vue2: `<script>
import { Rate } from 'yp-ui'

export default {
  data() {
    return {
    score: 3,
    score2: 3.5,
    }
  },
}
</script>

<template>
  <div class="demo-col">
    <yp-rate
      v-model="score"
      show-text
      :texts="['极差', '失望', '一般', '满意', '惊喜']"
    />
    <yp-rate
      v-model="score2"
      allow-half
      show-score
      score-template="{value} 分"
    />
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
  align-items: flex-start;
}
</style>`,
  react: `import { useState } from 'react'
import { Rate } from 'yp-react'

export function Demo() {
  const [score, setScore] = useState(3)
const [score2, setScore2] = useState(3.5)
  return (
    <>
      <div className="demo-col">
          <Rate
            value={score} onChange={setscore}
            show-text
            texts={['极差', '失望', '一般', '满意', '惊喜']} />
          <Rate
            value={score2} onChange={setscore2}
            allow-half
            show-score
            scoreTemplate="{value} 分" />
        </div>
    </>
  )
}`,
};
export const colorCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Rate } from 'yp-plus'

const score = ref(3)
const score2 = ref(4)
</script>

<template>
  <div class="demo-col">
    <YpRate
      v-model="score"
      :colors="['#99A9BF', '#F7BA2A', '#FF9900']"
      :low-threshold="2"
      :high-threshold="4"
      show-text
    />
    <YpRate
      v-model="score2"
      character="好"
      color="#1a66ff"
      :tooltips="['1', '2', '3', '4', '5']"
      :gap="10"
    />
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
  align-items: flex-start;
}
</style>`,
  vue2: `<script>
import { Rate } from 'yp-ui'

export default {
  data() {
    return {
    score: 3,
    score2: 4,
    }
  },
}
</script>

<template>
  <div class="demo-col">
    <yp-rate
      v-model="score"
      :colors="['#99A9BF', '#F7BA2A', '#FF9900']"
      :low-threshold="2"
      :high-threshold="4"
      show-text
    />
    <yp-rate
      v-model="score2"
      character="好"
      color="#1a66ff"
      :tooltips="['1', '2', '3', '4', '5']"
      :gap="10"
    />
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
  align-items: flex-start;
}
</style>`,
  react: `import { useState } from 'react'
import { Rate } from 'yp-react'

export function Demo() {
  const [score, setScore] = useState(3)
const [score2, setScore2] = useState(4)
  return (
    <>
      <div className="demo-col">
          <Rate
            value={score} onChange={setscore}
            colors={['#99A9BF', '#F7BA2A', '#FF9900']}
            lowThreshold={2}
            highThreshold={4}
            show-text />
          <Rate
            value={score2} onChange={setscore2}
            character="好"
            color="#1a66ff"
            tooltips={['1', '2', '3', '4', '5']}
            gap={10} />
        </div>
    </>
  )
}`,
};
