import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Segmented } from 'yp-plus'

const val = ref("日");
</script>

<template>
  <div class="demo-seg">
    <YpSegmented v-model="val" size="lg" :options="['日', '周', '月', '年']" />
    <YpSegmented v-model="val" :options="['日', '周', '月', '年']" />
    <YpSegmented v-model="val" size="sm" :options="['日', '周', '月', '年']" />
  </div>
</template>

<style scoped>
.demo-seg {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Segmented } from 'yp-ui'

const val = ref("日");
</script>

<template>
  <div class="demo-seg">
    <yp-segmented v-model="val" size="lg" :options="['日', '周', '月', '年']" />
    <yp-segmented v-model="val" :options="['日', '周', '月', '年']" />
    <yp-segmented v-model="val" size="sm" :options="['日', '周', '月', '年']" />
  </div>
</template>

<style scoped>
.demo-seg {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}
</style>`,
  react: `import { useState } from 'react'
import { Segmented } from 'yp-react'

export function Demo() {
  const [val, setVal] = useState("日")
  ;
  return (
    <>
      <div className="demo-seg">
          <Segmented value={val} onChange={setval} size="lg" options={['日', '周', '月', '年']} />
          <Segmented value={val} onChange={setval} options={['日', '周', '月', '年']} />
          <Segmented value={val} onChange={setval} size="sm" options={['日', '周', '月', '年']} />
        </div>
    </>
  )
}`,
};

export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Segmented } from 'yp-plus'

const val = ref("a");
const opts = [
  { label: "选项甲", value: "a" },
  { label: "选项乙", value: "b", disabled: true },
  { label: "选项丙", value: "c" },
];
</script>

<template>
  <div class="demo-seg">
    <YpSegmented v-model="val" block :options="opts" />
    <YpSegmented v-model="val" disabled :options="opts" />
  </div>
</template>

<style scoped>
.demo-seg {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Segmented } from 'yp-ui'

const val = ref("a");
const opts = [
  { label: "选项甲", value: "a" },
  { label: "选项乙", value: "b", disabled: true },
  { label: "选项丙", value: "c" },
];
</script>

<template>
  <div class="demo-seg">
    <yp-segmented v-model="val" block :options="opts" />
    <yp-segmented v-model="val" disabled :options="opts" />
  </div>
</template>

<style scoped>
.demo-seg {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>`,
  react: `import { useState } from 'react'
import { Segmented } from 'yp-react'

export function Demo() {
  const [val, setVal] = useState("a")
  ;
  const opts = [
    { label: "选项甲", value: "a" },
    { label: "选项乙", value: "b", disabled: true },
    { label: "选项丙", value: "c" },
  ];
  return (
    <>
      <div className="demo-seg">
          <Segmented value={val} onChange={setval} block options={opts} />
          <Segmented value={val} onChange={setval} disabled options={opts} />
        </div>
    </>
  )
}`,
};

export const verticalCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Segmented } from 'yp-plus'

const val = ref("list");
const opts = [
  { label: "列表", value: "list", icon: "☰" },
  { label: "看板", value: "kanban", icon: "▦" },
  { label: "日历", value: "calendar", icon: "▦" },
];
</script>

<template>
  <div class="demo-seg">
    <YpSegmented v-model="val" vertical :options="opts" />
    <YpSegmented
      v-model="val"
      direction="vertical"
      shape="round"
      :options="opts"
    />
  </div>
</template>

<style scoped>
.demo-seg {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  align-items: flex-start;
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Segmented } from 'yp-ui'

const val = ref("list");
const opts = [
  { label: "列表", value: "list", icon: "☰" },
  { label: "看板", value: "kanban", icon: "▦" },
  { label: "日历", value: "calendar", icon: "▦" },
];
</script>

<template>
  <div class="demo-seg">
    <yp-segmented v-model="val" vertical :options="opts" />
    <yp-segmented
      v-model="val"
      direction="vertical"
      shape="round"
      :options="opts"
    />
  </div>
</template>

<style scoped>
.demo-seg {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  align-items: flex-start;
}
</style>`,
  react: `import { useState } from 'react'
import { Segmented } from 'yp-react'

export function Demo() {
  const [val, setVal] = useState("list")
  ;
  const opts = [
    { label: "列表", value: "list", icon: "☰" },
    { label: "看板", value: "kanban", icon: "▦" },
    { label: "日历", value: "calendar", icon: "▦" },
  ];
  return (
    <>
      <div className="demo-seg">
          <Segmented value={val} onChange={setval} vertical options={opts} />
          <Segmented
            value={val} onChange={setval}
            direction="vertical"
            shape="round"
            options={opts} />
        </div>
    </>
  )
}`,
};

export const shapeCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Segmented } from 'yp-plus'

const val = ref("Daily");
const opts = ["Daily", "Weekly", "Monthly"];
</script>

<template>
  <div class="demo-seg">
    <YpSegmented v-model="val" shape="round" :options="opts" />
    <YpSegmented v-model="val" shape="round" block :options="opts" />
  </div>
</template>

<style scoped>
.demo-seg {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Segmented } from 'yp-ui'

const val = ref("Daily");
const opts = ["Daily", "Weekly", "Monthly"];
</script>

<template>
  <div class="demo-seg">
    <yp-segmented v-model="val" shape="round" :options="opts" />
    <yp-segmented v-model="val" shape="round" block :options="opts" />
  </div>
</template>

<style scoped>
.demo-seg {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>`,
  react: `import { useState } from 'react'
import { Segmented } from 'yp-react'

export function Demo() {
  const [val, setVal] = useState("Daily")
  ;
  const opts = ["Daily", "Weekly", "Monthly"];
  return (
    <>
      <div className="demo-seg">
          <Segmented value={val} onChange={setval} shape="round" options={opts} />
          <Segmented value={val} onChange={setval} shape="round" block options={opts} />
        </div>
    </>
  )
}`,
};

export const variantCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Segmented } from 'yp-plus'

const val = ref(1);
const opts = [
  { label: "选项一", value: 1 },
  { label: "选项二", value: 2 },
  { label: "选项三", value: 3 },
];
</script>

<template>
  <div class="demo-seg">
    <YpSegmented v-model= "val"
variant="primary-filled" :options="opts" />
    <YpSegmented v-model= "val"
variant="outline" :options="opts" />
  </div>
</template>

<style scoped>
.demo-seg {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Segmented } from 'yp-ui'

const val = ref(1);
const opts = [
  { label: "选项一", value: 1 },
  { label: "选项二", value: 2 },
  { label: "选项三", value: 3 },
];
</script>

<template>
  <div class="demo-seg">
    <yp-segmented v-model= "val"
variant="primary-filled" :options="opts" />
    <yp-segmented v-model= "val"
variant="outline" :options="opts" />
  </div>
</template>

<style scoped>
.demo-seg {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
}
</style>`,
  react: `import { useState } from 'react'
import { Segmented } from 'yp-react'

export function Demo() {
  const [val, setVal] = useState(1)
  ;
  const opts = [
    { label: "选项一", value: 1 },
    { label: "选项二", value: 2 },
    { label: "选项三", value: 3 },
  ];
  return (
    <>
      <div className="demo-seg">
          <Segmented value={val} onChange={setval} variant="primary-filled" options={opts} />
          <Segmented value={val} onChange={setval} variant="outline" options={opts} />
        </div>
    </>
  )
}`,
};

export const aliasCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Segmented } from 'yp-plus'

const val = ref("Mon");
const fieldProps = {
  label: "myLabel",
  value: "myValue",
  disabled: "myDisabled",
};
const options = [
  { myLabel: "Mon", myValue: "Mon" },
  { myLabel: "Tue", myValue: "Tue" },
  { myLabel: "Wed", myValue: "Wed", myDisabled: true },
  { myLabel: "Thu", myValue: "Thu" },
];
</script>

<template>
  <YpSegmented v-model="val" :options="options" :props="fieldProps" />
</template>`,
  vue2: `<script>
import { ref } from 'vue'
import { Segmented } from 'yp-ui'

const val = ref("Mon");
const fieldProps = {
  label: "myLabel",
  value: "myValue",
  disabled: "myDisabled",
};
const options = [
  { myLabel: "Mon", myValue: "Mon" },
  { myLabel: "Tue", myValue: "Tue" },
  { myLabel: "Wed", myValue: "Wed", myDisabled: true },
  { myLabel: "Thu", myValue: "Thu" },
];
</script>

<template>
  <yp-segmented v-model="val" :options="options" :props="fieldProps" />
</template>`,
  react: `import { useState } from 'react'
import { Segmented } from 'yp-react'

export function Demo() {
  const [val, setVal] = useState("Mon")
  ;
  const fieldProps = {
    label: "myLabel",
    value: "myValue",
    disabled: "myDisabled",
  };
  const options = [
    { myLabel: "Mon", myValue: "Mon" },
    { myLabel: "Tue", myValue: "Tue" },
    { myLabel: "Wed", myValue: "Wed", myDisabled: true },
    { myLabel: "Thu", myValue: "Thu" },
  ];
  return (
    <>
      <Segmented value={val} onChange={setval} options={options} props={fieldProps} />
    </>
  )
}`,
};
