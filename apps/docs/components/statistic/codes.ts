import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { Statistic } from 'yp-plus'
</script>

<template>
  <div class="stat-row">
    <YpStatistic title="总资产" :value="27800" />
    <YpStatistic label="活跃用户" :value="112893" tabular-nums />
    <YpStatistic title="加载中" :value="0" loading />
  </div>
</template>

<style scoped>
.stat-row {
  display: flex;
  flex-wrap: wrap;
  gap: 48px;
}
</style>`,
  vue2: `<script>
import { Statistic } from 'yp-ui'
</script>

<template>
  <div class="stat-row">
    <yp-statistic title="总资产" :value="27800" />
    <yp-statistic label="活跃用户" :value="112893" tabular-nums />
    <yp-statistic title="加载中" :value="0" loading />
  </div>
</template>

<style scoped>
.stat-row {
  display: flex;
  flex-wrap: wrap;
  gap: 48px;
}
</style>`,
  react: `import { Statistic } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="stat-row">
          <Statistic title="总资产" value={27800} />
          <Statistic label="活跃用户" value={112893} tabular-nums />
          <Statistic title="加载中" value={0}
loading />
        </div>
    </>
  )
}`,
};
export const unitCodes: DemoCodes = {
  vue3: `<script setup>
import { Statistic } from 'yp-plus'
</script>

<template>
  <div class="stat-row">
    <YpStatistic title="总资产" :value="82.76" unit="%" trend="increase" />
    <YpStatistic
      title="总资产"
      :value="82.76"
      unit="USD"
      trend="increase"
      color="blue"
    />
    <YpStatistic
      title="总资产"
      :value="82.76"
      unit="%"
      trend="decrease"
      color="red"
    />
  </div>
</template>

<style scoped>
.stat-row {
  display: flex;
  flex-wrap: wrap;
  gap: 48px;
}
</style>`,
  vue2: `<script>
import { Statistic } from 'yp-ui'
</script>

<template>
  <div class="stat-row">
    <yp-statistic title="总资产" :value="82.76" unit="%" trend="increase" />
    <yp-statistic
      title="总资产"
      :value="82.76"
      unit="USD"
      trend="increase"
      color="blue"
    />
    <yp-statistic
      title="总资产"
      :value="82.76"
      unit="%"
      trend="decrease"
      color="red"
    />
  </div>
</template>

<style scoped>
.stat-row {
  display: flex;
  flex-wrap: wrap;
  gap: 48px;
}
</style>`,
  react: `import { Statistic } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="stat-row">
          <Statistic title="总资产" value={82.76} unit="%" trend="increase" />
          <Statistic
            title="总资产"
            value={82.76}
            unit="USD"
            trend="increase"
            color="blue" />
          <Statistic
            title="总资产"
            value={82.76}
            unit="%"
            trend="decrease"
            color="red" />
        </div>
    </>
  )
}`,
};
export const trendCodes: DemoCodes = {
  vue3: `<script setup>
import { Statistic } from 'yp-plus'
</script>

<template>
  <div class="stat-row">
    <YpStatistic title="总资产" :value="82.76" unit="%" trend="increase" />
    <YpStatistic title="总资产" :value="82.76" unit="%" trend="decrease" />
    <YpStatistic
      title="总资产"
      :value="82.76"
      unit="%"
      trend="decrease"
      trend-placement="right"
    />
  </div>
</template>

<style scoped>
.stat-row {
  display: flex;
  flex-wrap: wrap;
  gap: 48px;
}
</style>`,
  vue2: `<script>
import { Statistic } from 'yp-ui'
</script>

<template>
  <div class="stat-row">
    <yp-statistic title="总资产" :value="82.76" unit="%" trend="increase" />
    <yp-statistic title="总资产" :value="82.76" unit="%" trend="decrease" />
    <yp-statistic
      title="总资产"
      :value="82.76"
      unit="%"
      trend="decrease"
      trend-placement="right"
    />
  </div>
</template>

<style scoped>
.stat-row {
  display: flex;
  flex-wrap: wrap;
  gap: 48px;
}
</style>`,
  react: `import { Statistic } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="stat-row">
          <Statistic title="总资产" value={82.76} unit="%" trend="increase" />
          <Statistic title="总资产" value={82.76} unit="%" trend="decrease" />
          <Statistic
            title="总资产"
            value={82.76}
            unit="%"
            trend="decrease"
            trendPlacement="right" />
        </div>
    </>
  )
}`,
};
export const prefixCodes: DemoCodes = {
  vue3: `<script setup>
import { Statistic } from 'yp-plus'
</script>

<template>
  <div class="stat-row">
    <YpStatistic
      title="账户余额"
      :value="1128.93"
      :precision="2"
      prefix="¥"
      suffix="元"
    />
    <YpStatistic
      title="成交额"
      :value="268500"
      group-separator=","
      decimal-separator="."
    >
      <template #prefix>$</template> <template #suffix>/月</template>
    </YpStatistic>
  </div>
</template>

<style scoped>
.stat-row {
  display: flex;
  flex-wrap: wrap;
  gap: 48px;
}
</style>`,
  vue2: `<script>
import { Statistic } from 'yp-ui'
</script>

<template>
  <div class="stat-row">
    <yp-statistic
      title="账户余额"
      :value="1128.93"
      :precision="2"
      prefix="¥"
      suffix="元"
    />
    <yp-statistic
      title="成交额"
      :value="268500"
      group-separator=","
      decimal-separator="."
    >
      <template #prefix>$</template> <template #suffix>/月</template>
    </yp-statistic>
  </div>
</template>

<style scoped>
.stat-row {
  display: flex;
  flex-wrap: wrap;
  gap: 48px;
}
</style>`,
  react: `import { Statistic } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="stat-row">
          <Statistic
            title="账户余额"
            value={1128.93}
            precision={2}
            prefix="¥"
            suffix="元" />
          <Statistic
            title="成交额"
            value={268500}
            groupSeparator=","
            decimalSeparator="."
          >
            <>$</> <>/月</>
          </Statistic>
        </div>
    </>
  )
}`,
};
export const colorCodes: DemoCodes = {
  vue3: `<script setup>
import { Statistic } from 'yp-plus'
</script>

<template>
  <div class="stat-row">
    <YpStatistic title="黑色" :value="56.08" unit="%" color="black" />
    <YpStatistic title="蓝色" :value="56.08" unit="%" color="blue" />
    <YpStatistic title="红色" :value="56.08" unit="%" color="red" />
    <YpStatistic title="橙色" :value="56.08" unit="%" color="orange" />
    <YpStatistic title="绿色" :value="56.08" unit="%" color="green" />
    <YpStatistic title="自定义" :value="56.08" unit="%" color="#8b5cf6" />
  </div>
</template>

<style scoped>
.stat-row {
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
}
</style>`,
  vue2: `<script>
import { Statistic } from 'yp-ui'
</script>

<template>
  <div class="stat-row">
    <yp-statistic title="黑色" :value="56.08" unit="%" color="black" />
    <yp-statistic title="蓝色" :value="56.08" unit="%" color="blue" />
    <yp-statistic title="红色" :value="56.08" unit="%" color="red" />
    <yp-statistic title="橙色" :value="56.08" unit="%" color="orange" />
    <yp-statistic title="绿色" :value="56.08" unit="%" color="green" />
    <yp-statistic title="自定义" :value="56.08" unit="%" color="#8b5cf6" />
  </div>
</template>

<style scoped>
.stat-row {
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
}
</style>`,
  react: `import { Statistic } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="stat-row">
          <Statistic title="黑色" value={56.08} unit="%" color="black" />
          <Statistic title="蓝色" value={56.08} unit="%" color="blue" />
          <Statistic title="红色" value={56.08} unit="%" color="red" />
          <Statistic title="橙色" value={56.08} unit="%" color="orange" />
          <Statistic title="绿色" value={56.08} unit="%" color="green" />
          <Statistic title="自定义" value={56.08} unit="%" color="#8b5cf6" />
        </div>
    </>
  )
}`,
};
export const animationCodes: DemoCodes = {
  vue3: `<script setup>
import { ref, onMounted } from 'vue'
import { Statistic } from 'yp-plus'

const start = ref(false)
onMounted(() => { start.value = true
})
</script>

<template>
  <div class="stat-row">
    <YpStatistic
      title="总收入"
      :value="172000"
      :animation="{ duration: 1500, valueFrom: 0 }"
      :animation-start="start"
      group-separator=","
    />
    <YpStatistic
      title="转化率"
      :value="82.76"
      :decimal-places="2"
      unit="%"
      :animation="{ duration: 1200, valueFrom: 0 }"
      :animation-start="start"
      color="green"
      trend="increase"
    />
  </div>
</template>

<style scoped>
.stat-row {
  display: flex;
  flex-wrap: wrap;
  gap: 48px;
}
</style>`,
  vue2: `<script>
import { ref, onMounted } from 'vue'
import { Statistic } from 'yp-ui'

const start = ref(false)
onMounted(() => { start.value = true
})
</script>

<template>
  <div class="stat-row">
    <yp-statistic
      title="总收入"
      :value="172000"
      :animation="{ duration: 1500, valueFrom: 0 }"
      :animation-start="start"
      group-separator=","
    />
    <yp-statistic
      title="转化率"
      :value="82.76"
      :decimal-places="2"
      unit="%"
      :animation="{ duration: 1200, valueFrom: 0 }"
      :animation-start="start"
      color="green"
      trend="increase"
    />
  </div>
</template>

<style scoped>
.stat-row {
  display: flex;
  flex-wrap: wrap;
  gap: 48px;
}
</style>`,
  react: `import { useState } from 'react'
import { Statistic } from 'yp-react'

export function Demo() {
  const [start, setStart] = useState(false)
  onMounted(() => { start.value = true
  })
  return (
    <>
      <div className="stat-row">
          <Statistic
            title="总收入"
            value={172000}
            animation={{ duration: 1500, valueFrom: 0 }}
            animationStart={start}
            groupSeparator="," />
          <Statistic
            title="转化率"
            value={82.76}
            decimalPlaces={2}
            unit="%"
            animation={{ duration: 1200, valueFrom: 0 }}
            animationStart={start}
            color="green"
            trend="increase" />
        </div>
    </>
  )
}`,
};
export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { Statistic } from 'yp-plus'
</script>

<template>
  <div class="stat-row">
    <YpStatistic title="日活用户" :value="98500" group-separator=",">
      <template #extra> <span class="extra-ok">较昨日 +24%</span> </template>
    </YpStatistic>
    <YpStatistic
      title="月活用户"
      :value="693700"
      group-separator=","
      extra="环比 -12%"
    />
  </div>
</template>

<style scoped>
.stat-row {
  display: flex;
  flex-wrap: wrap;
  gap: 48px;
}
.extra-ok {
  color: var(--yp-color-success, #2ba471);
}
</style>`,
  vue2: `<script>
import { Statistic } from 'yp-ui'
</script>

<template>
  <div class="stat-row">
    <yp-statistic title="日活用户" :value="98500" group-separator=",">
      <template #extra> <span class="extra-ok">较昨日 +24%</span> </template>
    </yp-statistic>
    <yp-statistic
      title="月活用户"
      :value="693700"
      group-separator=","
      extra="环比 -12%"
    />
  </div>
</template>

<style scoped>
.stat-row {
  display: flex;
  flex-wrap: wrap;
  gap: 48px;
}
.extra-ok {
  color: var(--yp-color-success, #2ba471);
}
</style>`,
  react: `import { Statistic } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="stat-row">
          <Statistic title="日活用户" value={98500} groupSeparator=",">
            <> <span className="extra-ok">较昨日 +24%</span> </>
          </Statistic>
          <Statistic
            title="月活用户"
            value={693700}
            groupSeparator=","
            extra="环比 -12%" />
        </div>
    </>
  )
}`,
};
export const countdownCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Button, StatisticCountdown } from 'yp-plus'

const deadline = ref(Date.now()+ 1000 * 60 * 60 * 7)
const vip = ref(Date.now()+ 1000 * 60 * 60 * 24 * 2)
function reset() { vip.value = Date.now()+ 1000 * 60 * 60 * 24 * 2
}
</script>

<template>
  <div class="stat-col">
    <div class="stat-row">
      <YpStatisticCountdown title="距离开抢" :value="deadline" />
      <YpStatisticCountdown
        title="VIP 剩余"
        format="DD [天] HH:mm:ss"
        :value="vip"
      />
    </div>
    <YpButton size="sm" @click="reset">重置 VIP</YpButton>
  </div>
</template>

<style scoped>
.stat-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}
.stat-row {
  display: flex;
  flex-wrap: wrap;
  gap: 48px;
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Button, StatisticCountdown } from 'yp-ui'

const deadline = ref(Date.now()+ 1000 * 60 * 60 * 7)
const vip = ref(Date.now()+ 1000 * 60 * 60 * 24 * 2)
function reset() { vip.value = Date.now()+ 1000 * 60 * 60 * 24 * 2
}
</script>

<template>
  <div class="stat-col">
    <div class="stat-row">
      <yp-statistic-countdown title="距离开抢" :value="deadline" />
      <yp-statistic-countdown
        title="VIP 剩余"
        format="DD [天] HH:mm:ss"
        :value="vip"
      />
    </div>
    <yp-button size="sm" @click="reset">重置 VIP</yp-button>
  </div>
</template>

<style scoped>
.stat-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}
.stat-row {
  display: flex;
  flex-wrap: wrap;
  gap: 48px;
}
</style>`,
  react: `import { useState } from 'react'
import { Button, StatisticCountdown } from 'yp-react'

export function Demo() {
  const [deadline, setDeadline] = useState(Date.now()
const [vip, setVip] = useState(Date.now()
  + 1000 * 60 * 60 * 7)
  + 1000 * 60 * 60 * 24 * 2)
function reset() { vip.value = Date.now()+ 1000 * 60 * 60 * 24 * 2
  }
return (
    <>
      <div className="stat-col">
          <div className="stat-row">
            <StatisticCountdown title="距离开抢" value={deadline} />
            <StatisticCountdown
              title="VIP 剩余"
              format="DD [天] HH:mm:ss"
              value={vip} />
          </div>
          <Button size="sm" onClick={reset}>重置 VIP</Button>
        </div>
    </>
  )
}`,
};
