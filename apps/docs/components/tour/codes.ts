import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Button, Tour } from 'yp-plus'

const open = ref(false)
const steps = [ { target: '#tour-demo-save', title: '保存操作', description: '点击这里可以保存当前内容。', placement: 'bottom', }, { target: '#tour-demo-more', title: '更多功能', description: '在这里可以找到更多操作入口。', placement: 'bottom', }, { title: '完成引导', description: '没有指定目标时，引导卡片会居中显示。', placement: 'center', },
]
</script>

<template>
  <div class="tour-demo">
    <div class="tour-demo__toolbar">
      <YpButton id="tour-demo-save" type="primary">保存</YpButton>
      <YpButton id="tour-demo-more">更多</YpButton>
      <YpButton @click="open = true">开始引导</YpButton>
    </div>
    <YpTour v-model:open="open" :steps="steps" @finish="open = false" />
  </div>
</template>

<style scoped>
.tour-demo__toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Button, Tour } from 'yp-ui'

const open = ref(false)
const steps = [ { target: '#tour-demo-save', title: '保存操作', description: '点击这里可以保存当前内容。', placement: 'bottom', }, { target: '#tour-demo-more', title: '更多功能', description: '在这里可以找到更多操作入口。', placement: 'bottom', }, { title: '完成引导', description: '没有指定目标时，引导卡片会居中显示。', placement: 'center', },
]
</script>

<template>
  <div class="tour-demo">
    <div class="tour-demo__toolbar">
      <yp-button id="tour-demo-save" type="primary">保存</yp-button>
      <yp-button id="tour-demo-more">更多</yp-button>
      <yp-button @click="open = true">开始引导</yp-button>
    </div>
    <yp-tour v-model:open="open" :steps="steps" @finish="open = false" />
  </div>
</template>

<style scoped>
.tour-demo__toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
}
</style>`,
  react: `import { useState } from 'react'
import { Button, Tour } from 'yp-react'

export function Demo() {
  const [open, setOpen] = useState(false)
const steps = [ { target: '#tour-demo-save', title: '保存操作', description: '点击这里可以保存当前内容。', placement: 'bottom', }, { target: '#tour-demo-more', title: '更多功能', description: '在这里可以找到更多操作入口。', placement: 'bottom', }, { title: '完成引导', description: '没有指定目标时，引导卡片会居中显示。', placement: 'center', },
  ]
  return (
    <>
      <div className="tour-demo">
          <div className="tour-demo__toolbar">
            <Button id="tour-demo-save" type="primary">保存</Button>
            <Button id="tour-demo-more">更多</Button>
            <Button onClick={() => { open = true }}>开始引导</Button>
          </div>
          <Tour open={open} onOpenChange={setOpen} steps={steps} onFinish={() => { open = false }} />
        </div>
    </>
  )
}`,
};
export const primaryCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Button, Tour } from 'yp-plus'

const open = ref(false)
const steps = [ { target: '#tour-primary-a', title: '主色引导', description: 'type="primary" 时使用主题色背景。', placement: 'right', }, { target: '#tour-primary-b', title: '可跳过', description: '支持跳过、上一步、下一步与完成。', placement: 'left', },
]
</script>

<template>
  <div class="tour-demo">
    <div class="row">
      <YpButton id="tour-primary-a">目标 A</YpButton> <span style="flex: 1" />
      <YpButton id="tour-primary-b">目标 B</YpButton>
    </div>
    <YpButton type="primary" @click="open = true">打开主色引导</YpButton>
    <YpTour v-model:open="open" type="primary" :steps="steps" />
  </div>
</template>

<style scoped>
.tour-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.row {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 48px;
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Button, Tour } from 'yp-ui'

const open = ref(false)
const steps = [ { target: '#tour-primary-a', title: '主色引导', description: 'type="primary" 时使用主题色背景。', placement: 'right', }, { target: '#tour-primary-b', title: '可跳过', description: '支持跳过、上一步、下一步与完成。', placement: 'left', },
]
</script>

<template>
  <div class="tour-demo">
    <div class="row">
      <yp-button id="tour-primary-a">目标 A</yp-button> <span style="flex: 1" />
      <yp-button id="tour-primary-b">目标 B</yp-button>
    </div>
    <yp-button type="primary" @click="open = true">打开主色引导</yp-button>
    <yp-tour v-model:open="open" type="primary" :steps="steps" />
  </div>
</template>

<style scoped>
.tour-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.row {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 48px;
}
</style>`,
  react: `import { useState } from 'react'
import { Button, Tour } from 'yp-react'

export function Demo() {
  const [open, setOpen] = useState(false)
const steps = [ { target: '#tour-primary-a', title: '主色引导', description: 'type="primary" 时使用主题色背景。', placement: 'right', }, { target: '#tour-primary-b', title: '可跳过', description: '支持跳过、上一步、下一步与完成。', placement: 'left', },
  ]
  return (
    <>
      <div className="tour-demo">
          <div className="row">
            <Button id="tour-primary-a">目标 A</Button> <span style="flex: 1" />
            <Button id="tour-primary-b">目标 B</Button>
          </div>
          <Button type="primary" onClick={() => { open = true }}>打开主色引导</Button>
          <Tour open={open} onOpenChange={setOpen} type="primary" steps={steps} />
        </div>
    </>
  )
}`,
};
export const controlledCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Button, Tour } from 'yp-plus'

const open = ref(false)
const current = ref(0)
const steps = [ { element: '#tour-ctrl-1', title: '第一步', body: '风格可用 element / body 字段。', placement: 'bottom', }, { element: '#tour-ctrl-2', title: '第二步', body: 'current 受控，可外部切换步骤。', placement: 'bottom', },
]
</script>

<template>
  <div class="tour-demo">
    <div class="tour-demo__toolbar">
      <YpButton id="tour-ctrl-1">步骤 1 目标</YpButton>
      <YpButton id="tour-ctrl-2">步骤 2 目标</YpButton>
    </div>
    <div class="tour-demo__toolbar">
      <YpButton @click="open = true">打开</YpButton>
      <YpButton :disabled="!open" @click="current = Math.max(0, current - 1)"
        >上一步</YpButton
      >
      <YpButton
        :disabled="!open"
        @click="current = Math.min(steps.length - 1, current + 1)"
        >下一步</YpButton
      >
      <span class="hint">current: {{ current }}</span>
    </div>
    <YpTour
      v-model:open="open"
      v-model:current="current"
      :steps="steps"
      :hide-skip="false"
    />
  </div>
</template>

<style scoped>
.tour-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.tour-demo__toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
}
.hint {
  font-size: 13px;
  color: var(--yp-color-text-secondary, #666);
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Button, Tour } from 'yp-ui'

const open = ref(false)
const current = ref(0)
const steps = [ { element: '#tour-ctrl-1', title: '第一步', body: '风格可用 element / body 字段。', placement: 'bottom', }, { element: '#tour-ctrl-2', title: '第二步', body: 'current 受控，可外部切换步骤。', placement: 'bottom', },
]
</script>

<template>
  <div class="tour-demo">
    <div class="tour-demo__toolbar">
      <yp-button id="tour-ctrl-1">步骤 1 目标</yp-button>
      <yp-button id="tour-ctrl-2">步骤 2 目标</yp-button>
    </div>
    <div class="tour-demo__toolbar">
      <yp-button @click="open = true">打开</yp-button>
      <yp-button :disabled="!open" @click="current = Math.max(0, current - 1)"
        >上一步</yp-button
      >
      <yp-button
        :disabled="!open"
        @click="current = Math.min(steps.length - 1, current + 1)"
        >下一步</yp-button
      >
      <span class="hint">current: {{ current }}</span>
    </div>
    <yp-tour
      v-model:open="open"
      v-model:current="current"
      :steps="steps"
      :hide-skip="false"
    />
  </div>
</template>

<style scoped>
.tour-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.tour-demo__toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
}
.hint {
  font-size: 13px;
  color: var(--yp-color-text-secondary, #666);
}
</style>`,
  react: `import { useState } from 'react'
import { Button, Tour } from 'yp-react'

export function Demo() {
  const [open, setOpen] = useState(false)
const [current, setCurrent] = useState(0)
const steps = [ { element: '#tour-ctrl-1', title: '第一步', body: '风格可用 element / body 字段。', placement: 'bottom', }, { element: '#tour-ctrl-2', title: '第二步', body: 'current 受控，可外部切换步骤。', placement: 'bottom', },
  ]
  return (
    <>
      <div className="tour-demo">
          <div className="tour-demo__toolbar">
            <Button id="tour-ctrl-1">步骤 1 目标</Button>
            <Button id="tour-ctrl-2">步骤 2 目标</Button>
          </div>
          <div className="tour-demo__toolbar">
            <Button onClick={() => { open = true }}>打开</Button>
            <Button disabled={!open} onClick={() => { current = Math.max(0, current - 1) }}
              >上一步</Button
            >
            <Button
              disabled={!open}
              onClick={() => { current = Math.min(steps.length - 1, current + 1) }}
              >下一步</Button
            >
            <span className="hint">current: {{ current }}</span>
          </div>
          <Tour
            open={open} onOpenChange={setOpen}
            current={current} onCurrentChange={setCurrent}
            steps={steps}
            hideSkip={false} />
        </div>
    </>
  )
}`,
};
export const noMaskCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Button, Tour } from 'yp-plus'

const open = ref(false)
const steps = [ { target: '#tour-nomask-btn', title: '无遮罩引导', description: '设置 :mask="false" 后不显示半透明遮罩，仅保留引导卡片。', placement: 'bottom', },
]
</script>

<template>
  <div class="tour-demo">
    <div class="tour-demo__toolbar">
      <YpButton id="tour-nomask-btn">目标按钮</YpButton>
      <YpButton type="primary" @click="open = true">无遮罩引导</YpButton>
    </div>
    <YpTour
      v-model:open="open"
      :mask="false"
      :steps="steps"
      @finish="open = false"
    />
  </div>
</template>

<style scoped>
.tour-demo__toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Button, Tour } from 'yp-ui'

const open = ref(false)
const steps = [ { target: '#tour-nomask-btn', title: '无遮罩引导', description: '设置 :mask="false" 后不显示半透明遮罩，仅保留引导卡片。', placement: 'bottom', },
]
</script>

<template>
  <div class="tour-demo">
    <div class="tour-demo__toolbar">
      <yp-button id="tour-nomask-btn">目标按钮</yp-button>
      <yp-button type="primary" @click="open = true">无遮罩引导</yp-button>
    </div>
    <yp-tour
      v-model:open="open"
      :mask="false"
      :steps="steps"
      @finish="open = false"
    />
  </div>
</template>

<style scoped>
.tour-demo__toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
}
</style>`,
  react: `import { useState } from 'react'
import { Button, Tour } from 'yp-react'

export function Demo() {
  const [open, setOpen] = useState(false)
const steps = [ { target: '#tour-nomask-btn', title: '无遮罩引导', description: '设置 :mask="false" 后不显示半透明遮罩，仅保留引导卡片。', placement: 'bottom', },
  ]
  return (
    <>
      <div className="tour-demo">
          <div className="tour-demo__toolbar">
            <Button id="tour-nomask-btn">目标按钮</Button>
            <Button type="primary" onClick={() => { open = true }}>无遮罩引导</Button>
          </div>
          <Tour
            open={open} onOpenChange={setOpen}
            mask={false}
            steps={steps}
            onFinish={() => { open = false }} />
        </div>
    </>
  )
}`,
};
