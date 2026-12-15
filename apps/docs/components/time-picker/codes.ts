import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { TimePicker } from 'yp-plus'

const time = ref(null)
</script>

<template><YpTimePicker v-model="time" format="HH:mm:ss" clearable /></template>`,
  vue2: `<script>
import { TimePicker } from 'yp-ui'

export default {
  data() {
    return {
    time: null,
    }
  },
}
</script>

<template><yp-time-picker v-model="time" format="HH:mm:ss" clearable /></template>`,
  react: `import { useState } from 'react'
import { TimePicker } from 'yp-react'

export function Demo() {
  const [time, setTime] = useState(null)
  return (
    <>
      <TimePicker value={time} onChange={settime} format="HH:mm:ss" clearable />
    </>
  )
}`,
};
export const clearableCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { TimePicker } from 'yp-plus'

const time = ref('09:30')
</script>

<template>
  <YpTimePicker v-model="time" clearable format="HH:mm" placeholder="可清空" />
</template>`,
  vue2: `<script>
import { TimePicker } from 'yp-ui'

export default {
  data() {
    return {
    time: '09:30',
    }
  },
}
</script>

<template>
  <yp-time-picker v-model="time" clearable format="HH:mm" placeholder="可清空" />
</template>`,
  react: `import { useState } from 'react'
import { TimePicker } from 'yp-react'

export function Demo() {
  const [time, setTime] = useState('09:30')
  return (
    <>
      <TimePicker value={time} onChange={settime} clearable format="HH:mm" placeholder="可清空" />
    </>
  )
}`,
};
export const rangeCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { TimePicker } from 'yp-plus'

const range = ref(null)
</script>

<template>
  <YpTimePicker v-model="range" is-range clearable format="HH:mm" />
</template>`,
  vue2: `<script>
import { TimePicker } from 'yp-ui'

export default {
  data() {
    return {
    range: null,
    }
  },
}
</script>

<template>
  <yp-time-picker v-model="range" is-range clearable format="HH:mm" />
</template>`,
  react: `import { useState } from 'react'
import { TimePicker } from 'yp-react'

export function Demo() {
  const [range, setRange] = useState(null)
  return (
    <>
      <TimePicker value={range} onChange={setrange} is-range clearable format="HH:mm" />
    </>
  )
}`,
};
export const stepsCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { TimePicker } from 'yp-plus'

const time = ref(null)
</script>

<template>
  <YpTimePicker
    v-model="time"
    clearable
    format="HH:mm"
    :hour-step="2"
    :minute-step="15"
  />
</template>`,
  vue2: `<script>
import { TimePicker } from 'yp-ui'

export default {
  data() {
    return {
    time: null,
    }
  },
}
</script>

<template>
  <yp-time-picker
    v-model="time"
    clearable
    format="HH:mm"
    :hour-step="2"
    :minute-step="15"
  />
</template>`,
  react: `import { useState } from 'react'
import { TimePicker } from 'yp-react'

export function Demo() {
  const [time, setTime] = useState(null)
  return (
    <>
      <TimePicker
          value={time} onChange={settime}
          clearable
          format="HH:mm"
          hourStep={2}
          minuteStep={15} />
    </>
  )
}`,
};
export const disabledTimeCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { TimePicker } from 'yp-plus'

const time = ref(null)
function disabledHours() { return [0, 1, 2, 3, 4, 5, 6, 22, 23] }
function disabledMinutes(hour: number) { if (hour === 12) return [0, 15, 30, 45]
return [] }
</script>

<template>
  <YpTimePicker
    v-model="time"
    clearable
    format="HH:mm"
    :disabled-hours="disabledHours"
    :disabled-minutes="disabledMinutes"
  />
</template>`,
  vue2: `<script>
import { ref } from 'vue'
import { TimePicker } from 'yp-ui'

const time = ref(null)
function disabledHours() { return [0, 1, 2, 3, 4, 5, 6, 22, 23] }
function disabledMinutes(hour: number) { if (hour === 12) return [0, 15, 30, 45]
return [] }
</script>

<template>
  <yp-time-picker
    v-model="time"
    clearable
    format="HH:mm"
    :disabled-hours="disabledHours"
    :disabled-minutes="disabledMinutes"
  />
</template>`,
  react: `import { useState } from 'react'
import { TimePicker } from 'yp-react'

export function Demo() {
  const [time, setTime] = useState(null)
function disabledHours() { return [0, 1, 2, 3, 4, 5, 6, 22, 23] }
function disabledMinutes(hour: number) { if (hour === 12) return [0, 15, 30, 45]
return [] }
return (
    <>
      <TimePicker
          value={time} onChange={settime}
          clearable
          format="HH:mm"
          disabledHours={disabledHours}
          disabledMinutes={disabledMinutes} />
    </>
  )
}`,
};
export const statusCodes: DemoCodes = {
  vue3: `<script setup>
import { TimePicker } from 'yp-plus'
</script>

<template>
  <div style="display: flex; gap: 12px; flex-wrap: wrap">
    <YpTimePicker status="error" placeholder="error" />
    <YpTimePicker status="warning" placeholder="warning" />
    <YpTimePicker status="success" placeholder="success" />
  </div>
</template>`,
  vue2: `<script>
import { TimePicker } from 'yp-ui'
</script>

<template>
  <div style="display: flex; gap: 12px; flex-wrap: wrap">
    <yp-time-picker status="error" placeholder="error" />
    <yp-time-picker status="warning" placeholder="warning" />
    <yp-time-picker status="success" placeholder="success" />
  </div>
</template>`,
  react: `import { TimePicker } from 'yp-react'

export function Demo() {
  return (
    <>
      <div style="display: flex; gap: 12px; flex-wrap: wrap">
          <TimePicker status="error" placeholder="error" />
          <TimePicker status="warning" placeholder="warning" />
          <TimePicker status="success" placeholder="success" />
        </div>
    </>
  )
}`,
};
