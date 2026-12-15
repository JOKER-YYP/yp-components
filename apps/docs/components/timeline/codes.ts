import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { Timeline } from 'yp-plus'

const items = [
  { content: "创建订单", time: "2024-01-01 10:00" },
  { content: "仓库拣货", time: "2024-01-01 12:30" },
  { content: "已发货", time: "2024-01-01 14:20", type: "success" },
];
</script>

<template><YpTimeline :items="items" /></template>`,
  vue2: `<script>
import { Timeline } from 'yp-ui'

const items = [
  { content: "创建订单", time: "2024-01-01 10:00" },
  { content: "仓库拣货", time: "2024-01-01 12:30" },
  { content: "已发货", time: "2024-01-01 14:20", type: "success" },
];
</script>

<template><yp-timeline :items="items" /></template>`,
  react: `import { Timeline } from 'yp-react'

export function Demo() {
  const items = [
    { content: "创建订单", time: "2024-01-01 10:00" },
    { content: "仓库拣货", time: "2024-01-01 12:30" },
    { content: "已发货", time: "2024-01-01 14:20", type: "success" },
  ];
  return (
    <>
      <Timeline items={items} />
    </>
  )
}`,
};
export const modeCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { RadioButton, RadioGroup, Timeline } from 'yp-plus'

const mode = ref('alternate')
const items = [ { content: '事件一', timestamp: '2024-01-01' }, { content: '事件二', timestamp: '2024-02-01' }, { content: '事件三', timestamp: '2024-03-01' }, { content: '事件四', timestamp: '2024-04-01' },
]
</script>

<template>
  <div class="tl-demo">
    <YpRadioGroup v-model="mode" option-type="button" size="sm">
      <YpRadioButton value="left">left</YpRadioButton>
      <YpRadioButton value="right">right</YpRadioButton>
      <YpRadioButton value="alternate">alternate</YpRadioButton>
      <YpRadioButton value="alternate-reverse">alternate-reverse</YpRadioButton>
    </YpRadioGroup>
    <YpTimeline :mode="mode" :items="items" />
  </div>
</template>

<style scoped>
.tl-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { RadioButton, RadioGroup, Timeline } from 'yp-ui'

const mode = ref('alternate')
const items = [ { content: '事件一', timestamp: '2024-01-01' }, { content: '事件二', timestamp: '2024-02-01' }, { content: '事件三', timestamp: '2024-03-01' }, { content: '事件四', timestamp: '2024-04-01' },
]
</script>

<template>
  <div class="tl-demo">
    <yp-radio-group v-model="mode" option-type="button" size="sm">
      <yp-radio-button value="left">left</yp-radio-button>
      <yp-radio-button value="right">right</yp-radio-button>
      <yp-radio-button value="alternate">alternate</yp-radio-button>
      <yp-radio-button value="alternate-reverse">alternate-reverse</yp-radio-button>
    </yp-radio-group>
    <yp-timeline :mode="mode" :items="items" />
  </div>
</template>

<style scoped>
.tl-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>`,
  react: `import { useState } from 'react'
import { RadioButton, RadioGroup, Timeline } from 'yp-react'

export function Demo() {
  const [mode, setMode] = useState('alternate')
const items = [ { content: '事件一', timestamp: '2024-01-01' }, { content: '事件二', timestamp: '2024-02-01' }, { content: '事件三', timestamp: '2024-03-01' }, { content: '事件四', timestamp: '2024-04-01' },
  ]
  return (
    <>
      <div className="tl-demo">
          <RadioGroup value={mode} onChange={setmode} optionType="button" size="sm">
            <RadioButton value="left">left</RadioButton>
            <RadioButton value="right">right</RadioButton>
            <RadioButton value="alternate">alternate</RadioButton>
            <RadioButton value="alternate-reverse">alternate-reverse</RadioButton>
          </RadioGroup>
          <Timeline mode={mode} items={items} />
        </div>
    </>
  )
}`,
};
export const layoutCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { RadioButton, RadioGroup, Timeline } from 'yp-plus'

const layout = ref('horizontal')
const items = [ { label: '2022-01-01', content: '事件一' }, { label: '2022-02-01', content: '事件二' }, { label: '2022-03-01', content: '事件三' }, { label: '2022-04-01', content: '事件四' },
]
</script>

<template>
  <div class="tl-demo">
    <YpRadioGroup v-model="layout" option-type="button" size="sm">
      <YpRadioButton value="vertical">vertical</YpRadioButton>
      <YpRadioButton value="horizontal">horizontal</YpRadioButton>
    </YpRadioGroup>
    <YpTimeline :layout="layout" mode="same" :items="items" />
  </div>
</template>

<style scoped>
.tl-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { RadioButton, RadioGroup, Timeline } from 'yp-ui'

const layout = ref('horizontal')
const items = [ { label: '2022-01-01', content: '事件一' }, { label: '2022-02-01', content: '事件二' }, { label: '2022-03-01', content: '事件三' }, { label: '2022-04-01', content: '事件四' },
]
</script>

<template>
  <div class="tl-demo">
    <yp-radio-group v-model="layout" option-type="button" size="sm">
      <yp-radio-button value="vertical">vertical</yp-radio-button>
      <yp-radio-button value="horizontal">horizontal</yp-radio-button>
    </yp-radio-group>
    <yp-timeline :layout="layout" mode="same" :items="items" />
  </div>
</template>

<style scoped>
.tl-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>`,
  react: `import { useState } from 'react'
import { RadioButton, RadioGroup, Timeline } from 'yp-react'

export function Demo() {
  const [layout, setLayout] = useState('horizontal')
const items = [ { label: '2022-01-01', content: '事件一' }, { label: '2022-02-01', content: '事件二' }, { label: '2022-03-01', content: '事件三' }, { label: '2022-04-01', content: '事件四' },
  ]
  return (
    <>
      <div className="tl-demo">
          <RadioGroup value={layout} onChange={setlayout} optionType="button" size="sm">
            <RadioButton value="vertical">vertical</RadioButton>
            <RadioButton value="horizontal">horizontal</RadioButton>
          </RadioGroup>
          <Timeline layout={layout}
mode="same" items={items} />
        </div>
    </>
  )
}`,
};
export const reverseCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Switch, Timeline } from 'yp-plus'

const reverse = ref(true)
const items = [ { content: '创建订单', timestamp: '2018-04-15' }, { content: '审核通过', timestamp: '2018-04-13' }, { content: '完成', timestamp: '2018-04-11', type: 'success' },
]
</script>

<template>
  <div class="tl-demo">
    <YpSwitch v-model="reverse" /> <span class="hint">reverse</span>
    <YpTimeline :reverse="reverse" :items="items" />
  </div>
</template>

<style scoped>
.tl-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}
.hint {
  font-size: 12px;
  color: var(--yp-color-text-secondary, #5c6778);
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Switch, Timeline } from 'yp-ui'

const reverse = ref(true)
const items = [ { content: '创建订单', timestamp: '2018-04-15' }, { content: '审核通过', timestamp: '2018-04-13' }, { content: '完成', timestamp: '2018-04-11', type: 'success' },
]
</script>

<template>
  <div class="tl-demo">
    <yp-switch v-model="reverse" /> <span class="hint">reverse</span>
    <yp-timeline :reverse="reverse" :items="items" />
  </div>
</template>

<style scoped>
.tl-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}
.hint {
  font-size: 12px;
  color: var(--yp-color-text-secondary, #5c6778);
}
</style>`,
  react: `import { useState } from 'react'
import { Switch, Timeline } from 'yp-react'

export function Demo() {
  const [reverse, setReverse] = useState(true)
const items = [ { content: '创建订单', timestamp: '2018-04-15' }, { content: '审核通过', timestamp: '2018-04-13' }, { content: '完成', timestamp: '2018-04-11', type: 'success' },
  ]
  return (
    <>
      <div className="tl-demo">
          <Switch value={reverse} onChange={setreverse} /> <span className="hint">reverse</span>
          <Timeline reverse={reverse} items={items} />
        </div>
    </>
  )
}`,
};
export const colorCodes: DemoCodes = {
  vue3: `<script setup>
import { Timeline } from 'yp-plus'

const items = [
  { content: "主色节点", type: "primary", timestamp: "09:00" },
  { content: "成功节点", type: "success", timestamp: "10:00" },
  { content: "警告节点", type: "warning", timestamp: "11:00" },
  { content: "错误节点", type: "error", timestamp: "12:00" },
  { content: "自定义色", color: "#8b5cf6", timestamp: "13:00", hollow: true },
];
</script>

<template><YpTimeline :items="items" /></template>`,
  vue2: `<script>
import { Timeline } from 'yp-ui'

const items = [
  { content: "主色节点", type: "primary", timestamp: "09:00" },
  { content: "成功节点", type: "success", timestamp: "10:00" },
  { content: "警告节点", type: "warning", timestamp: "11:00" },
  { content: "错误节点", type: "error", timestamp: "12:00" },
  { content: "自定义色", color: "#8b5cf6", timestamp: "13:00", hollow: true },
];
</script>

<template><yp-timeline :items="items" /></template>`,
  react: `import { Timeline } from 'yp-react'

export function Demo() {
  const items = [
    { content: "主色节点", type: "primary", timestamp: "09:00" },
    { content: "成功节点", type: "success", timestamp: "10:00" },
    { content: "警告节点", type: "warning", timestamp: "11:00" },
    { content: "错误节点", type: "error", timestamp: "12:00" },
    { content: "自定义色", color: "#8b5cf6", timestamp: "13:00", hollow: true },
  ];
  return (
    <>
      <Timeline items={items} />
    </>
  )
}`,
};
export const pendingCodes: DemoCodes = {
  vue3: `<script setup>
import { Timeline } from 'yp-plus'

const items = [
  { content: "已提交申请", time: "09:00" },
  { content: "部门审批中", time: "10:30", loading: true },
];
</script>

<template><YpTimeline :items="items" pending="等待终审…" /></template>`,
  vue2: `<script>
import { Timeline } from 'yp-ui'

const items = [
  { content: "已提交申请", time: "09:00" },
  { content: "部门审批中", time: "10:30", loading: true },
];
</script>

<template><yp-timeline :items="items" pending="等待终审…" /></template>`,
  react: `import { Timeline } from 'yp-react'

export function Demo() {
  const items = [
    { content: "已提交申请", time: "09:00" },
    { content: "部门审批中", time: "10:30", loading: true },
  ];
  return (
    <>
      <Timeline items={items} pending="等待终审…" />
    </>
  )
}`,
};
export const itemCodes: DemoCodes = {
  vue3: `<script setup>
import { Timeline, TimelineItem } from 'yp-plus'
</script>

<template>
  <YpTimeline theme="default">
    <YpTimelineItem timestamp="2018-04-15" type="primary">
      自定义节点内容 <template #footer>附加说明</template>
    </YpTimelineItem>
    <YpTimelineItem timestamp="2018-04-13" type="success" hollow>
      空心节点
    </YpTimelineItem>
    <YpTimelineItem timestamp="2018-04-11" line-type="dashed" color="#e37318">
      虚线连接 <template #dot>●</template>
    </YpTimelineItem>
  </YpTimeline>
</template>`,
  vue2: `<script>
import { Timeline, TimelineItem } from 'yp-ui'
</script>

<template>
  <yp-timeline theme="default">
    <yp-timeline-item timestamp="2018-04-15" type="primary">
      自定义节点内容 <template #footer>附加说明</template>
    </yp-timeline-item>
    <yp-timeline-item timestamp="2018-04-13" type="success" hollow>
      空心节点
    </yp-timeline-item>
    <yp-timeline-item timestamp="2018-04-11" line-type="dashed" color="#e37318">
      虚线连接 <template #dot>●</template>
    </yp-timeline-item>
  </yp-timeline>
</template>`,
  react: `import { Timeline, TimelineItem } from 'yp-react'

export function Demo() {
  return (
    <>
      <Timeline theme="default">
          <TimelineItem timestamp="2018-04-15" type="primary">
            自定义节点内容 <>附加说明</>
          </TimelineItem>
          <TimelineItem timestamp="2018-04-13" type="success" hollow>
            空心节点
          </TimelineItem>
          <TimelineItem timestamp="2018-04-11" lineType="dashed" color="#e37318">
            虚线连接 <>●</>
          </TimelineItem>
        </Timeline>
    </>
  )
}`,
};
