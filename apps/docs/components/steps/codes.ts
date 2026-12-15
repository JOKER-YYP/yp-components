import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Button, Steps } from 'yp-plus'

const current = ref(1)
const items = [ { title: '填写信息', description: '基本信息' }, { title: '确认提交', description: '核对内容' }, { title: '完成', description: '提交成功' },
]
function next() { current.value = current.value >= items.length ? 0 :
current.value + 1
}
</script>

<template>
  <div class="demo-steps">
    <YpSteps v-model:current="current" :items="items" />
    <YpButton size="sm" @click="next">下一步</YpButton>
  </div>
</template>

<style scoped>
.demo-steps {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 720px;
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Button, Steps } from 'yp-ui'

const current = ref(1)
const items = [ { title: '填写信息', description: '基本信息' }, { title: '确认提交', description: '核对内容' }, { title: '完成', description: '提交成功' },
]
function next() { current.value = current.value >= items.length ? 0 :
current.value + 1
}
</script>

<template>
  <div class="demo-steps">
    <yp-steps v-model:current="current" :items="items" />
    <yp-button size="sm" @click="next">下一步</yp-button>
  </div>
</template>

<style scoped>
.demo-steps {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 720px;
}
</style>`,
  react: `import { useState } from 'react'
import { Button, Steps } from 'yp-react'

export function Demo() {
  const [current, setCurrent] = useState(1)
const items = [ { title: '填写信息', description: '基本信息' }, { title: '确认提交', description: '核对内容' }, { title: '完成', description: '提交成功' },
  ]
function next() { current.value = current.value >= items.length ? 0 :
current.value + 1
  }
return (
    <>
      <div className="demo-steps">
          <Steps current={current} onCurrentChange={setCurrent} items={items} />
          <Button size="sm" onClick={next}>下一步</Button>
        </div>
    </>
  )
}`,
};
export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { Steps } from 'yp-plus'

const verticalItems = [ { title: '步骤一', description: '描述信息' }, { title: '步骤二', description: '出错了', status: 'error' }, { title: '步骤三', description: '待进行' },
]
const dotItems = [ { title: '已完成', description: '说明文字' }, { title: '进行中', description: '说明文字' }, { title: '未开始', description: '说明文字' },
]
</script>

<template>
  <div class="demo-steps">
    <YpSteps
      direction="vertical"
      :current="1"
      :items="verticalItems"
      style="max-width: 280px"
    />
    <YpSteps
      theme="dot"
      :current="1"
      label-placement="vertical"
      :items="dotItems"
    />
    <YpSteps
      separator="arrow"
      :current="1"
      :options="[
        { title: '选配货品' },
        { title: '确认订单' },
        { title: '支付完成' },
      ]"
    />
  </div>
</template>

<style scoped>
.demo-steps {
  display: flex;
  flex-direction: column;
  gap: 28px;
  max-width: 720px;
}
</style>`,
  vue2: `<script>
import { Steps } from 'yp-ui'

const verticalItems = [ { title: '步骤一', description: '描述信息' }, { title: '步骤二', description: '出错了', status: 'error' }, { title: '步骤三', description: '待进行' },
]
const dotItems = [ { title: '已完成', description: '说明文字' }, { title: '进行中', description: '说明文字' }, { title: '未开始', description: '说明文字' },
]
</script>

<template>
  <div class="demo-steps">
    <yp-steps
      direction="vertical"
      :current="1"
      :items="verticalItems"
      style="max-width: 280px"
    />
    <yp-steps
      theme="dot"
      :current="1"
      label-placement="vertical"
      :items="dotItems"
    />
    <yp-steps
      separator="arrow"
      :current="1"
      :options="[
        { title: '选配货品' },
        { title: '确认订单' },
        { title: '支付完成' },
      ]"
    />
  </div>
</template>

<style scoped>
.demo-steps {
  display: flex;
  flex-direction: column;
  gap: 28px;
  max-width: 720px;
}
</style>`,
  react: `import { Steps } from 'yp-react'

export function Demo() {
  const verticalItems = [ { title: '步骤一', description: '描述信息' }, { title: '步骤二', description: '出错了', status: 'error' }, { title: '步骤三', description: '待进行' },
  ]
const dotItems = [ { title: '已完成', description: '说明文字' }, { title: '进行中', description: '说明文字' }, { title: '未开始', description: '说明文字' },
  ]
  return (
    <>
      <div className="demo-steps">
          <Steps
            direction="vertical"
            current={1}
            items={verticalItems}
            style={{ width: 280 }} />
          <Steps
            theme="dot"
            current={1}
            labelPlacement="vertical"
            items={dotItems} />
          <Steps
            separator="arrow"
            current={1}
            options={[
              { title: '选配货品' },
              { title: '确认订单' },
              { title: '支付完成' },
            ]} />
        </div>
    </>
  )
}`,
};
export const interactiveCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Steps } from 'yp-plus'

import { MENU_ICON_HOME, MENU_ICON_LIST, MENU_ICON_SETTING } from 'yp-shared'
const current = ref(1)
const items = [ { title: '登录', description: '账号校验', icon: MENU_ICON_HOME, value: 'login', }, { title: '填写', description: '表单信息', icon: MENU_ICON_LIST, value: 'form', subTitle: 'Left 00:00:08', }, { title: '设置', description: '偏好配置', icon: MENU_ICON_SETTING, value: 'setting', disabled: true, }, { title: '完成', description: '提交成功', value: 'done', }, ]
</script>

<template>
  <div class="demo-steps">
    <YpSteps
      v-model:current="current"
      :items="items"
      size="small"
      status="process"
      finish-status="finish"
    />
    <p class="demo-steps__hint">
      点击步骤可切换（禁用项不可点）。当前：{{ current }}
    </p>
    <YpSteps
      :current="1"
      sequence="reverse"
      separator="dashed"
      :items="[
        { title: '正向第一步' },
        { title: '正向第二步' },
        { title: '正向第三步' },
      ]"
    />
  </div>
</template>

<style scoped>
.demo-steps {
  display: flex;
  flex-direction: column;
  gap: 20px;
  max-width: 760px;
}
.demo-steps__hint {
  margin: 0;
  font-size: 13px;
  color: var(--yp-color-text-secondary, rgba(0, 0, 0, 0.6));
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Steps } from 'yp-ui'
import { MENU_ICON_HOME, MENU_ICON_LIST, MENU_ICON_SETTING } from 'yp-shared'

const current = ref(1)
const items = [ { title: '登录', description: '账号校验', icon: MENU_ICON_HOME, value: 'login', }, { title: '填写', description: '表单信息', icon: MENU_ICON_LIST, value: 'form', subTitle: 'Left 00:00:08', }, { title: '设置', description: '偏好配置', icon: MENU_ICON_SETTING, value: 'setting', disabled: true, }, { title: '完成', description: '提交成功', value: 'done', }, ]
</script>

<template>
  <div class="demo-steps">
    <yp-steps
      v-model:current="current"
      :items="items"
      size="small"
      status="process"
      finish-status="finish"
    />
    <p class="demo-steps__hint">
      点击步骤可切换（禁用项不可点）。当前：{{ current }}
    </p>
    <yp-steps
      :current="1"
      sequence="reverse"
      separator="dashed"
      :items="[
        { title: '正向第一步' },
        { title: '正向第二步' },
        { title: '正向第三步' },
      ]"
    />
  </div>
</template>

<style scoped>
.demo-steps {
  display: flex;
  flex-direction: column;
  gap: 20px;
  max-width: 760px;
}
.demo-steps__hint {
  margin: 0;
  font-size: 13px;
  color: var(--yp-color-text-secondary, rgba(0, 0, 0, 0.6));
}
</style>`,
  react: `import { useState } from 'react'
import { Steps } from 'yp-react'

export function Demo() {
  const [current, setCurrent] = useState(1)
const items = [ { title: '登录', description: '账号校验', icon: MENU_ICON_HOME, value: 'login', }, { title: '填写', description: '表单信息', icon: MENU_ICON_LIST, value: 'form', subTitle: 'Left 00:00:08', }, { title: '设置', description: '偏好配置', icon: MENU_ICON_SETTING, value: 'setting', disabled: true, }, { title: '完成', description: '提交成功', value: 'done', }, ]
  return (
    <>
      <div className="demo-steps">
          <Steps
            current={current} onCurrentChange={setCurrent}
            items={items}
            size="small"
            status="process"
            finishStatus="finish" />
          <p className="demo-steps__hint">
            点击步骤可切换（禁用项不可点）。当前：{{ current }}
          </p>
          <Steps
            current={1}
            sequence="reverse"
            separator="dashed"
            items={[
              { title: '正向第一步' },
              { title: '正向第二步' },
              { title: '正向第三步' },
            ]} />
        </div>
    </>
  )
}`,
};
