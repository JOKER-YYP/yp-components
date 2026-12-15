import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { Progress } from 'yp-plus'
</script>

<template>
  <div class="stack">
    <YpProgress :percent="30" /> <YpProgress :percent="50" status="active" />
    <YpProgress :percent="70" /> <YpProgress :percent="100" />
  </div>
</template>

<style scoped>
.stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  max-width: 480px;
}
</style>`,
  vue2: `<script>
import { Progress } from 'yp-ui'
</script>

<template>
  <div class="stack">
    <yp-progress :percent="30" /> <yp-progress :percent="50" status="active" />
    <yp-progress :percent="70" /> <yp-progress :percent="100" />
  </div>
</template>

<style scoped>
.stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  max-width: 480px;
}
</style>`,
  react: `import { Progress } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="stack">
          <Progress percent={30} /> <Progress percent={50} status="active" />
          <Progress percent={70} /> <Progress percent={100} />
        </div>
    </>
  )
}`,
};

export const statusCodes: DemoCodes = {
  vue3: `<script setup>
import { Progress } from 'yp-plus'
</script>

<template>
  <div class="stack">
    <YpProgress :percent="100" status="success" />
    <YpProgress :percent="80" status="warning" />
    <YpProgress :percent="50" status="exception" />
    <YpProgress :percentage="60" status="error" />
  </div>
</template>

<style scoped>
.stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  max-width: 480px;
}
</style>`,
  vue2: `<script>
import { Progress } from 'yp-ui'
</script>

<template>
  <div class="stack">
    <yp-progress :percent="100" status="success" />
    <yp-progress :percent="80" status="warning" />
    <yp-progress :percent="50" status="exception" />
    <yp-progress :percentage="60" status="error" />
  </div>
</template>

<style scoped>
.stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  max-width: 480px;
}
</style>`,
  react: `import { Progress } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="stack">
          <Progress percent={100} status="success" />
          <Progress percent={80} status="warning" />
          <Progress percent={50} status="exception" />
          <Progress percentage={60} status="error" />
        </div>
    </>
  )
}`,
};

export const circleCodes: DemoCodes = {
  vue3: `<script setup>
import { Progress } from 'yp-plus'
</script>

<template>
  <div class="row">
    <YpProgress type="circle" :percent="75" />
    <YpProgress type="circle" :percent="100" status="success" />
    <YpProgress type="circle" :percent="70" status="exception" />
    <YpProgress type="dashboard" :percent="80" />
  </div>
</template>

<style scoped>
.row {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  align-items: center;
}
</style>`,
  vue2: `<script>
import { Progress } from 'yp-ui'
</script>

<template>
  <div class="row">
    <yp-progress type="circle" :percent="75" />
    <yp-progress type="circle" :percent="100" status="success" />
    <yp-progress type="circle" :percent="70" status="exception" />
    <yp-progress type="dashboard" :percent="80" />
  </div>
</template>

<style scoped>
.row {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  align-items: center;
}
</style>`,
  react: `import { Progress } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="row">
          <Progress type="circle" percent={75} />
          <Progress type="circle" percent={100} status="success" />
          <Progress type="circle" percent={70} status="exception" />
          <Progress type="dashboard" percent={80} />
        </div>
    </>
  )
}`,
};

export const insideCodes: DemoCodes = {
  vue3: `<script setup>
import { Progress } from 'yp-plus'
</script>

<template>
  <div class="stack">
    <YpProgress :percent="60" text-inside :stroke-width="18" />
    <YpProgress :percentage="80" theme="plump" />
    <YpProgress :percent="45" indicator-placement="inside" :stroke-width="16" />
  </div>
</template>

<style scoped>
.stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  max-width: 480px;
}
</style>`,
  vue2: `<script>
import { Progress } from 'yp-ui'
</script>

<template>
  <div class="stack">
    <yp-progress :percent="60" text-inside :stroke-width="18" />
    <yp-progress :percentage="80" theme="plump" />
    <yp-progress :percent="45" indicator-placement="inside" :stroke-width="16" />
  </div>
</template>

<style scoped>
.stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  max-width: 480px;
}
</style>`,
  react: `import { Progress } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="stack">
          <Progress percent={60} text-inside strokeWidth={18} />
          <Progress percentage={80} theme="plump" />
          <Progress percent={45} indicatorPlacement="inside" strokeWidth={16} />
        </div>
    </>
  )
}`,
};

export const customCodes: DemoCodes = {
  vue3: `<script setup>
import { Progress } from 'yp-plus'
</script>

<template>
  <div class="stack">
    <YpProgress :percent="40" color="#722ed1" />
    <YpProgress
      :percent="70"
      :stroke-color="{ from: '#108ee9', to: '#87d068' }"
      trail-color="#f0f0f0"
    />
    <YpProgress :percent="55" :format="(p) => \`\${p} 分\`" />
    <YpProgress :percent="60" :steps="8" />
    <YpProgress :percent="70" striped striped-flow />
    <YpProgress :percent="30" indeterminate />
  </div>
</template>

<style scoped>
.stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  max-width: 480px;
}
</style>`,
  vue2: `<script>
import { Progress } from 'yp-ui'
</script>

<template>
  <div class="stack">
    <yp-progress :percent="40" color="#722ed1" />
    <yp-progress
      :percent="70"
      :stroke-color="{ from: '#108ee9', to: '#87d068' }"
      trail-color="#f0f0f0"
    />
    <yp-progress :percent="55" :format="(p) => \`\${p} 分\`" />
    <yp-progress :percent="60" :steps="8" />
    <yp-progress :percent="70" striped striped-flow />
    <yp-progress :percent="30" indeterminate />
  </div>
</template>

<style scoped>
.stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  max-width: 480px;
}
</style>`,
  react: `import { Progress } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="stack">
          <Progress percent={40} color="#722ed1" />
          <Progress
            percent={70}
            strokeColor={{ from: '#108ee9', to: '#87d068' }}
            trailColor="#f0f0f0" />
          <Progress percent={55} :format="(p) => \`\${p} 分\`" />
          <Progress percent={60} steps={8} />
          <Progress percent={70} striped striped-flow />
          <Progress percent={30} indeterminate />
        </div>
    </>
  )
}`,
};

export const sizeCodes: DemoCodes = {
  vue3: `<script setup>
import { Progress } from 'yp-plus'
</script>

<template>
  <div class="stack">
    <YpProgress :percent="50" size="sm" />
    <YpProgress :percent="50" size="md" />
    <YpProgress :percent="50" size="lg" />
    <div class="row">
      <YpProgress type="circle" :percent="60" size="sm" />
      <YpProgress type="circle" :percent="60" size="md" />
      <YpProgress type="circle" :percent="60" size="lg" />
    </div>
  </div>
</template>

<style scoped>
.stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  max-width: 480px;
}
.row {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  align-items: center;
}
</style>`,
  vue2: `<script>
import { Progress } from 'yp-ui'
</script>

<template>
  <div class="stack">
    <yp-progress :percent="50" size="sm" />
    <yp-progress :percent="50" size="md" />
    <yp-progress :percent="50" size="lg" />
    <div class="row">
      <yp-progress type="circle" :percent="60" size="sm" />
      <yp-progress type="circle" :percent="60" size="md" />
      <yp-progress type="circle" :percent="60" size="lg" />
    </div>
  </div>
</template>

<style scoped>
.stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  max-width: 480px;
}
.row {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  align-items: center;
}
</style>`,
  react: `import { Progress } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="stack">
          <Progress percent={50} size="sm" />
          <Progress percent={50} size="md" />
          <Progress percent={50} size="lg" />
          <div className="row">
            <Progress type="circle" percent={60} size="sm" />
            <Progress type="circle" percent={60} size="md" />
            <Progress type="circle" percent={60} size="lg" />
          </div>
        </div>
    </>
  )
}`,
};
