import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Calendar } from 'yp-plus'

const value = ref(new Date())
</script>

<template><YpCalendar v-model="value" theme="card" /></template>`,
  vue2: `<script>
import { Calendar } from 'yp-ui'

export default {
  data() {
    return {
    value: new Date(),
    }
  },
}
</script>

<template><yp-calendar v-model="value" theme="card" /></template>`,
  react: `import { useState } from 'react'
import { Calendar } from 'yp-react'

export function Demo() {
  const [value, setValue] = useState(new Date())
return (
    <>
      <Calendar value={value} onChange={setvalue} theme="card" />
    </>
  )
}`,
};
export const modeCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Calendar, RadioButton, RadioGroup } from 'yp-plus'

const mode = ref('month')
const value = ref(new Date())
</script>

<template>
  <div class="cal-demo">
    <YpRadioGroup v-model="mode" option-type="button" size="sm">
      <YpRadioButton value="month">month</YpRadioButton>
      <YpRadioButton value="year">year</YpRadioButton>
    </YpRadioGroup>
    <YpCalendar v-model="value" :mode="mode" theme="card" />
  </div>
</template>

<style scoped>
.cal-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}
</style>`,
  vue2: `<script>
import { Calendar, RadioButton, RadioGroup } from 'yp-ui'

export default {
  data() {
    return {
    mode: 'month',
    value: new Date(),
    }
  },
}
</script>

<template>
  <div class="cal-demo">
    <yp-radio-group v-model="mode" option-type="button" size="sm">
      <yp-radio-button value="month">month</yp-radio-button>
      <yp-radio-button value="year">year</yp-radio-button>
    </yp-radio-group>
    <yp-calendar v-model="value" :mode="mode" theme="card" />
  </div>
</template>

<style scoped>
.cal-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}
</style>`,
  react: `import { useState } from 'react'
import { Calendar, RadioButton, RadioGroup } from 'yp-react'

export function Demo() {
  const [mode, setMode] = useState('month')
const [value, setValue] = useState(new Date())
return (
    <>
      <div className="cal-demo">
          <RadioGroup value={mode} onChange={setmode} optionType="button" size="sm">
            <RadioButton value="month">month</RadioButton>
            <RadioButton value="year">year</RadioButton>
          </RadioGroup>
          <Calendar value={value} onChange={setvalue}
mode={mode} theme="card" />
        </div>
    </>
  )
}`,
};
export const themeCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Calendar, RadioButton, RadioGroup } from 'yp-plus'

const theme = ref('full')
</script>

<template>
  <div class="cal-demo">
    <YpRadioGroup v-model="theme" option-type="button" size="sm">
      <YpRadioButton value="full">full</YpRadioButton>
      <YpRadioButton value="card">card</YpRadioButton>
    </YpRadioGroup>
    <YpCalendar :theme="theme" />
  </div>
</template>

<style scoped>
.cal-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>`,
  vue2: `<script>
import { Calendar, RadioButton, RadioGroup } from 'yp-ui'

export default {
  data() {
    return {
    theme: 'full',
    }
  },
}
</script>

<template>
  <div class="cal-demo">
    <yp-radio-group v-model="theme" option-type="button" size="sm">
      <yp-radio-button value="full">full</yp-radio-button>
      <yp-radio-button value="card">card</yp-radio-button>
    </yp-radio-group>
    <yp-calendar :theme="theme" />
  </div>
</template>

<style scoped>
.cal-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>`,
  react: `import { useState } from 'react'
import { Calendar, RadioButton, RadioGroup } from 'yp-react'

export function Demo() {
  const [theme, setTheme] = useState('full')
return (
    <>
      <div className="cal-demo">
          <RadioGroup value={theme} onChange={settheme} optionType="button" size="sm">
            <RadioButton value="full">full</RadioButton>
            <RadioButton value="card">card</RadioButton>
          </RadioGroup>
          <Calendar theme={theme} />
        </div>
    </>
  )
}`,
};
export const weekendCodes: DemoCodes = {
  vue3: `<script setup>
import { Calendar } from 'yp-plus'

const firstDayOfWeek = 1;
</script>

<template>
  <YpCalendar
    theme="card"
    :first-day-of-week="firstDayOfWeek"
    :controller-config="{ weekend: true, mode: true, current: true }"
  />
</template>`,
  vue2: `<script>
import { Calendar } from 'yp-ui'

const firstDayOfWeek = 1;
</script>

<template>
  <yp-calendar
    theme="card"
    :first-day-of-week="firstDayOfWeek"
    :controller-config="{ weekend: true, mode: true, current: true }"
  />
</template>`,
  react: `import { Calendar } from 'yp-react'

export function Demo() {
  const firstDayOfWeek = 1;
  return (
    <>
      <Calendar
          theme="card"
          firstDayOfWeek={firstDayOfWeek}
          controllerConfig={{ weekend: true, mode: true, current: true }} />
    </>
  )
}`,
};
export const disabledCodes: DemoCodes = {
  vue3: `<script setup>
import { Calendar } from 'yp-plus'

function disabledDate(date: Date) {
  return date.getDay() === 0 || date.getDay() === 6;
}
</script>

<template><YpCalendar theme="card" :disabled-date="disabledDate" /></template>`,
  vue2: `<script>
import { Calendar } from 'yp-ui'

function disabledDate(date: Date) {
  return date.getDay() === 0 || date.getDay() === 6;
}
</script>

<template><yp-calendar theme="card" :disabled-date="disabledDate" /></template>`,
  react: `import { Calendar } from 'yp-react'

export function Demo() {
  function disabledDate(date: Date) {
    return date.getDay() === 0 || date.getDay() === 6;
  }
return (
    <>
      <Calendar theme="card" disabledDate={disabledDate} />
    </>
  )
}`,
};
export const cellCodes: DemoCodes = {
  vue3: `<script setup>
import { Calendar } from 'yp-plus'

const events: Record<string, string> = {
  "2026-12-10": "发布",
  "2026-12-15": "评审",
  "2026-12-25": "休假",
};
</script>

<template>
  <YpCalendar theme="full" :year="2026" :month="12">
    <template #cellAppend="{ cell }">
      <span v-if="events[cell.formattedDate]" class="tag">
        {{ events[cell.formattedDate] }}
      </span>
    </template>
  </YpCalendar>
</template>

<style scoped>
.tag {
  display: inline-block;
  margin-top: 2px;
  padding: 0 4px;
  border-radius: 2px;
  background: rgba(0, 82, 217, 0.1);
  color: var(--yp-color-primary, #0052d9);
  font-size: 11px;
}
</style>`,
  vue2: `<script>
import { Calendar } from 'yp-ui'

const events: Record<string, string> = {
  "2026-12-10": "发布",
  "2026-12-15": "评审",
  "2026-12-25": "休假",
};
</script>

<template>
  <yp-calendar theme="full" :year="2026" :month="12">
    <template #cellAppend="{ cell }">
      <span v-if="events[cell.formattedDate]" class="tag">
        {{ events[cell.formattedDate] }}
      </span>
    </template>
  </yp-calendar>
</template>

<style scoped>
.tag {
  display: inline-block;
  margin-top: 2px;
  padding: 0 4px;
  border-radius: 2px;
  background: rgba(0, 82, 217, 0.1);
  color: var(--yp-color-primary, #0052d9);
  font-size: 11px;
}
</style>`,
  react: `import { Calendar } from 'yp-react'

export function Demo() {
  const events: Record<string, string> = {
    "2026-12-10": "发布",
    "2026-12-15": "评审",
    "2026-12-25": "休假",
  };
  return (
    <>
      <Calendar theme="full" year={2026} month={12}>
          <>
            <span className="tag">
              {{ events[cell.formattedDate] }}
            </span>
          </>
        </Calendar>
    </>
  )
}`,
};
export const multipleCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Calendar } from 'yp-plus'

const value = ref([new Date()])
</script>

<template><YpCalendar v-model="value" multiple theme="card" /></template>`,
  vue2: `<script>
import { Calendar } from 'yp-ui'

export default {
  data() {
    return {
    value: [new Date()],
    }
  },
}
</script>

<template><yp-calendar v-model="value" multiple theme="card" /></template>`,
  react: `import { useState } from 'react'
import { Calendar } from 'yp-react'

export function Demo() {
  const [value, setValue] = useState([new Date()])
return (
    <>
      <Calendar value={value} onChange={setvalue} multiple theme="card" />
    </>
  )
}`,
};
export const lunarCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'

const showLunar = ref(true)
const showHoliday = ref(true)
const theme = ref('full')
const value = ref(new Date(2026, 11, 10))
</script>

<template>
  <div class="cal-demo">
    <div class="row">
      <YpSwitch v-model="showLunar" /> <span>标注农历</span>
      <YpSwitch v-model="showHoliday" /> <span>标注节假日 / 节气</span>
    </div>
    <YpRadioGroup v-model="theme" option-type="button" size="sm">
      <YpRadioButton value="full">full</YpRadioButton>
      <YpRadioButton value="card">card</YpRadioButton>
    </YpRadioGroup>
    <div class="cal-demo__panel">
      <YpCalendar
        v-model="value"
        :theme="theme"
        :show-lunar="showLunar"
        :show-holiday="showHoliday"
        :year="2026"
        :month="12"
      />
    </div>
  </div>
</template>

<style scoped>
.cal-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
}
.cal-demo__panel {
  width: 100%;
}
</style>`,
  vue2: `<script>
export default {
  data() {
    return {
      showLunar: true,
      showHoliday: true,
      theme: 'full',
      value: new Date(2026, 11, 10),
    }
  },
}
</script>

<template>
  <div class="cal-demo">
    <div class="row">
      <yp-switch v-model="showLunar" /> <span>标注农历</span>
      <yp-switch v-model="showHoliday" /> <span>标注节假日 / 节气</span>
    </div>
    <yp-radio-group v-model="theme" option-type="button" size="sm">
      <yp-radio-button value="full">full</yp-radio-button>
      <yp-radio-button value="card">card</yp-radio-button>
    </yp-radio-group>
    <div class="cal-demo__panel">
      <yp-calendar
        v-model="value"
        :theme="theme"
        :show-lunar="showLunar"
        :show-holiday="showHoliday"
        :year="2026"
        :month="12"
      />
    </div>
  </div>
</template>

<style scoped>
.cal-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
}
.cal-demo__panel {
  width: 100%;
}
</style>`,
  react: `import { useState } from 'react'
import { Calendar, Switch, RadioButton, RadioGroup } from 'yp-react'

export function Demo() {
  const [showLunar, setShowLunar] = useState(true)
  const [showHoliday, setShowHoliday] = useState(true)
  const [theme, setTheme] = useState('full')
  const [value, setValue] = useState(new Date(2026, 11, 10))

  return (
    <div className="cal-demo">
      <div className="row">
        <Switch checked={showLunar} onChange={setShowLunar} /> <span>标注农历</span>
        <Switch checked={showHoliday} onChange={setShowHoliday} />{' '}
        <span>标注节假日 / 节气</span>
      </div>
      <RadioGroup value={theme} onChange={setTheme} optionType="button" size="sm">
        <RadioButton value="full">full</RadioButton>
        <RadioButton value="card">card</RadioButton>
      </RadioGroup>
      <div className="cal-demo__panel">
        <Calendar
          value={value}
          onChange={setValue}
          theme={theme}
          showLunar={showLunar}
          showHoliday={showHoliday}
          year={2026}
          month={12}
        />
      </div>
    </div>
  )
}`,
};
