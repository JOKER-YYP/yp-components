import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { DatePicker } from 'yp-plus'

const date = ref(null)
</script>

<template><YpDatePicker v-model="date" clearable /></template>`,
  vue2: `<script>
import { DatePicker } from 'yp-ui'

export default {
  data() {
    return {
    date: null,
    }
  },
}
</script>

<template><yp-date-picker v-model="date" clearable /></template>`,
  react: `import { useState } from 'react'
import { DatePicker } from 'yp-react'

export function Demo() {
  const [date, setDate] = useState(null)
return (
    <>
      <DatePicker value={date} onChange={setdate} clearable />
    </>
  )
}`,
};
export const datetimeCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { DatePicker } from 'yp-plus'

const value = ref(null)
</script>

<template>
  <YpDatePicker
    v-model="value"
    type="datetime"
    clearable
    placeholder="请选择日期"
  />
</template>`,
  vue2: `<script>
import { DatePicker } from 'yp-ui'

export default {
  data() {
    return {
    value: null,
    }
  },
}
</script>

<template>
  <yp-date-picker
    v-model="value"
    type="datetime"
    clearable
    placeholder="请选择日期"
  />
</template>`,
  react: `import { useState } from 'react'
import { DatePicker } from 'yp-react'

export function Demo() {
  const [value, setValue] = useState(null)
return (
    <>
      <DatePicker
          value={value} onChange={setvalue}
          type="datetime"
          clearable
          placeholder="请选择日期" />
    </>
  )
}`,
};
export const clearableCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { DatePicker } from 'yp-plus'

const date = ref('2024-06-15')
</script>

<template>
  <YpDatePicker v-model="date" clearable placeholder="可清空" />
</template>`,
  vue2: `<script>
import { DatePicker } from 'yp-ui'

export default {
  data() {
    return {
    date: '2024-06-15',
    }
  },
}
</script>

<template>
  <yp-date-picker v-model="date" clearable placeholder="可清空" />
</template>`,
  react: `import { useState } from 'react'
import { DatePicker } from 'yp-react'

export function Demo() {
  const [date, setDate] = useState('2024-06-15')
return (
    <>
      <DatePicker value={date} onChange={setdate} clearable placeholder="可清空" />
    </>
  )
}`,
};
export const rangeCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { DatePicker } from 'yp-plus'

const range = ref(null)
</script>

<template><YpDatePicker v-model="range" type="daterange" clearable /></template>`,
  vue2: `<script>
import { DatePicker } from 'yp-ui'

export default {
  data() {
    return {
    range: null,
    }
  },
}
</script>

<template><yp-date-picker v-model="range" type="daterange" clearable /></template>`,
  react: `import { useState } from 'react'
import { DatePicker } from 'yp-react'

export function Demo() {
  const [range, setRange] = useState(null)
return (
    <>
      <DatePicker value={range} onChange={setrange} type="daterange" clearable />
    </>
  )
}`,
};
export const allowEmptyCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { DatePicker } from 'yp-plus'

const range = ref(['2026-11-19', ''])
</script>

<template>
  <YpDatePicker
    v-model="range"
    type="daterange"
    clearable
    :allow-empty="[false, true]"
    separator="→"
    end-placeholder="Till Now"
  />
</template>`,
  vue2: `<script>
import { DatePicker } from 'yp-ui'

export default {
  data() {
    return {
    range: ['2026-11-19', ''],
    }
  },
}
</script>

<template>
  <yp-date-picker
    v-model="range"
    type="daterange"
    clearable
    :allow-empty="[false, true]"
    separator="→"
    end-placeholder="Till Now"
  />
</template>`,
  react: `import { useState } from 'react'
import { DatePicker } from 'yp-react'

export function Demo() {
  const [range, setRange] = useState(['2026-11-19', ''])
return (
    <>
      <DatePicker
          value={range} onChange={setrange}
          type="daterange"
          clearable
          allowEmpty={[false, true]}
          separator="→"
          endPlaceholder="Till Now" />
    </>
  )
}`,
};
export const multipleCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { DatePicker } from 'yp-plus'

const dates = ref(['2024-01-04', '2024-01-12', '2024-01-16'])
const weeks = ref(['2026-44周', '2026-47周', '2026-46周'])
const quarters = ref(['2026-Q2', '2026-Q3'])
</script>

<template>
  <div
    style="display: flex; flex-direction: column; gap: 12px; max-width: 420px"
  >
    <YpDatePicker
      v-model="dates"
      type="dates"
      clearable
      placeholder="选择日期"
    />
    <YpDatePicker v-model="weeks" type="weeks" clearable placeholder="选择周" />
    <YpDatePicker
      v-model="quarters"
      type="quarters"
      clearable
      placeholder="选择季度"
    />
  </div>
</template>`,
  vue2: `<script>
import { DatePicker } from 'yp-ui'

export default {
  data() {
    return {
    dates: ['2024-01-04', '2024-01-12', '2024-01-16'])
const weeks = ref(['2026-44周', '2026-47周', '2026-46周'])
const quarters = ref(['2026-Q2', '2026-Q3'],
    }
  },
}
</script>

<template>
  <div
    style="display: flex; flex-direction: column; gap: 12px; max-width: 420px"
  >
    <yp-date-picker
      v-model="dates"
      type="dates"
      clearable
      placeholder="选择日期"
    />
    <yp-date-picker v-model="weeks" type="weeks" clearable placeholder="选择周" />
    <yp-date-picker
      v-model="quarters"
      type="quarters"
      clearable
      placeholder="选择季度"
    />
  </div>
</template>`,
  react: `import { useState } from 'react'
import { DatePicker } from 'yp-react'

export function Demo() {
  const [dates, setDates] = useState(['2024-01-04', '2024-01-12', '2024-01-16'])
const [weeks, setWeeks] = useState(['2026-44周', '2026-47周', '2026-46周'])
const [quarters, setQuarters] = useState(['2026-Q2', '2026-Q3'])
return (
    <>
      <div
          style="display: flex; flex-direction: column; gap: 12px; max-width: 420px"
        >
          <DatePicker
            value={dates} onChange={setdates}
            type="dates"
            clearable
            placeholder="选择日期" />
          <DatePicker value={weeks} onChange={setweeks} type="weeks" clearable placeholder="选择周" />
          <DatePicker
            value={quarters} onChange={setquarters}
            type="quarters"
            clearable
            placeholder="选择季度" />
        </div>
    </>
  )
}`,
};
export const monthCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { DatePicker } from 'yp-plus'

const month = ref(null)
const year = ref(null)
</script>

<template>
  <div style="display: flex; gap: 12px; flex-wrap: wrap">
    <YpDatePicker v-model="month" type="month" clearable placeholder="选择月" />
    <YpDatePicker v-model="year" type="year" clearable placeholder="选择年" />
  </div>
</template>`,
  vue2: `<script>
import { DatePicker } from 'yp-ui'

export default {
  data() {
    return {
    month: null)
const year = ref(null,
    }
  },
}
</script>

<template>
  <div style="display: flex; gap: 12px; flex-wrap: wrap">
    <yp-date-picker v-model="month" type="month" clearable placeholder="选择月" />
    <yp-date-picker v-model="year" type="year" clearable placeholder="选择年" />
  </div>
</template>`,
  react: `import { useState } from 'react'
import { DatePicker } from 'yp-react'

export function Demo() {
  const [month, setMonth] = useState(null)
const [year, setYear] = useState(null)
return (
    <>
      <div style="display: flex; gap: 12px; flex-wrap: wrap">
          <DatePicker value={month} onChange={setmonth} type="month" clearable placeholder="选择月" />
          <DatePicker value={year} onChange={setyear} type="year" clearable placeholder="选择年" />
        </div>
    </>
  )
}`,
};
export const disabledDateCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { DatePicker } from 'yp-plus'

const date = ref(null)
function disablePast(d: Date) { const today = new Date()
today.setHours(0, 0, 0, 0)
return d.getTime() < today.getTime() }
</script>

<template>
  <YpDatePicker v-model="date" clearable :disabled-date="disablePast" />
</template>`,
  vue2: `<script>
import { ref } from 'vue'
import { DatePicker } from 'yp-ui'

const date = ref(null)
function disablePast(d: Date) { const today = new Date()
today.setHours(0, 0, 0, 0)
return d.getTime() < today.getTime() }
</script>

<template>
  <yp-date-picker v-model="date" clearable :disabled-date="disablePast" />
</template>`,
  react: `import { useState } from 'react'
import { DatePicker } from 'yp-react'

export function Demo() {
  const [date, setDate] = useState(null)
function disablePast(d: Date) { const today = new Date()
today.setHours(0, 0, 0, 0)
return d.getTime() < today.getTime() }
return (
    <>
      <DatePicker value={date} onChange={setdate} clearable disabledDate={disablePast} />
    </>
  )
}`,
};
export const shortcutsCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { DatePicker } from 'yp-plus'

const date = ref(null)
const shortcuts = [ { text: '今天', value: () => new Date() }, { text: '一周前', value: () => { const d = new Date()
d.setDate(d.getDate() - 7)
return d }, }, { text: '一个月前', value: () => { const d = new Date()
d.setMonth(d.getMonth() - 1)
return d }, }, ]
</script>

<template>
  <YpDatePicker v-model="date" clearable :shortcuts="shortcuts" />
</template>`,
  vue2: `<script>
import { ref } from 'vue'
import { DatePicker } from 'yp-ui'

const date = ref(null)
const shortcuts = [ { text: '今天', value: () => new Date() }, { text: '一周前', value: () => { const d = new Date()
d.setDate(d.getDate() - 7)
return d }, }, { text: '一个月前', value: () => { const d = new Date()
d.setMonth(d.getMonth() - 1)
return d }, }, ]
</script>

<template>
  <yp-date-picker v-model="date" clearable :shortcuts="shortcuts" />
</template>`,
  react: `import { useState } from 'react'
import { DatePicker } from 'yp-react'

export function Demo() {
  const [date, setDate] = useState(null)
const shortcuts = [ { text: '今天', value: () => new Date() }, { text: '一周前', value: () => { const d = new Date()
d.setDate(d.getDate() - 7)
return d }, }, { text: '一个月前', value: () => { const d = new Date()
d.setMonth(d.getMonth() - 1)
return d }, }, ]
  return (
    <>
      <DatePicker value={date} onChange={setdate} clearable shortcuts={shortcuts} />
    </>
  )
}`,
};
export const statusCodes: DemoCodes = {
  vue3: `<script setup>
import { DatePicker } from 'yp-plus'
</script>

<template>
  <div style="display: flex; gap: 12px; flex-wrap: wrap">
    <YpDatePicker status="error" placeholder="error" />
    <YpDatePicker status="warning" placeholder="warning" />
    <YpDatePicker status="success" placeholder="success" />
  </div>
</template>`,
  vue2: `<script>
import { DatePicker } from 'yp-ui'
</script>

<template>
  <div style="display: flex; gap: 12px; flex-wrap: wrap">
    <yp-date-picker status="error" placeholder="error" />
    <yp-date-picker status="warning" placeholder="warning" />
    <yp-date-picker status="success" placeholder="success" />
  </div>
</template>`,
  react: `import { DatePicker } from 'yp-react'

export function Demo() {
  return (
    <>
      <div style="display: flex; gap: 12px; flex-wrap: wrap">
          <DatePicker status="error" placeholder="error" />
          <DatePicker status="warning" placeholder="warning" />
          <DatePicker status="success" placeholder="success" />
        </div>
    </>
  )
}`,
};
