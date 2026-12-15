import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, Notification } from 'yp-plus'

function openBasic() { Notification.open({ title: '通知标题', description: '这里是通知内容的详细描述。', })
}
function openInfo() { Notification.info({ title: '消息', description: '这是一条信息类通知。', })
}
</script>

<template>
  <div class="demo-row">
    <YpButton @click="openBasic">基础通知</YpButton>
    <YpButton @click="openInfo">带图标 Info</YpButton>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>`,
  vue2: `<script>
import { Button, Notification } from 'yp-ui'

function openBasic() { Notification.open({ title: '通知标题', description: '这里是通知内容的详细描述。', })
}
function openInfo() { Notification.info({ title: '消息', description: '这是一条信息类通知。', })
}
</script>

<template>
  <div class="demo-row">
    <yp-button @click="openBasic">基础通知</yp-button>
    <yp-button @click="openInfo">带图标 Info</yp-button>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>`,
  react: `import { Button, Notification } from 'yp-react'

export function Demo() {
  function openBasic() { Notification.open({ title: '通知标题', description: '这里是通知内容的详细描述。', })
  }
function openInfo() { Notification.info({ title: '消息', description: '这是一条信息类通知。', })
  }
return (
    <>
      <div className="demo-row">
          <Button onClick={openBasic}>基础通知</Button>
          <Button onClick={openInfo}>带图标 Info</Button>
        </div>
    </>
  )
}`,
};
export const typesCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, Notification } from 'yp-plus'
</script>

<template>
  <div class="demo-row">
    <YpButton
      @click="Notification.success({ title: '成功', description: '已保存' })"
    >
      成功
    </YpButton>
    <YpButton
      @click="Notification.warning({ title: '警告', description: '磁盘将满' })"
    >
      警告
    </YpButton>
    <YpButton
      theme="danger"
      @click="Notification.error({ title: '错误', description: '请求失败' })"
    >
      错误
    </YpButton>
    <YpButton
      @click="
        Notification.primary({ title: '主题色', description: 'primary 类型' })
      "
    >
      Primary
    </YpButton>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>`,
  vue2: `<script>
import { Button, Notification } from 'yp-ui'
</script>

<template>
  <div class="demo-row">
    <yp-button
      @click="Notification.success({ title: '成功', description: '已保存' })"
    >
      成功
    </yp-button>
    <yp-button
      @click="Notification.warning({ title: '警告', description: '磁盘将满' })"
    >
      警告
    </yp-button>
    <yp-button
      theme="danger"
      @click="Notification.error({ title: '错误', description: '请求失败' })"
    >
      错误
    </yp-button>
    <yp-button
      @click="
        Notification.primary({ title: '主题色', description: 'primary 类型' })
      "
    >
      Primary
    </yp-button>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>`,
  react: `import { Button, Notification } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-row">
          <Button
            onClick={() => { Notification.success({ title: '成功', description: '已保存' }) }}
          >
            成功
          </Button>
          <Button
            onClick={() => { Notification.warning({ title: '警告', description: '磁盘将满' }) }}
          >
            警告
          </Button>
          <Button
            theme="danger"
            onClick={() => { Notification.error({ title: '错误', description: '请求失败' }) }}
          >
            错误
          </Button>
          <Button
            onClick={() => { 
              Notification.primary({ title: '主题色', description: 'primary 类型' })
             }}
          >
            Primary
          </Button>
        </div>
    </>
  )
}`,
};
export const placementCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Button, Notification, RadioButton, RadioGroup } from 'yp-plus'

import type { NotificationPlacement } from 'yp-shared'
const placement = ref('topRight')
function open() { Notification.open({ title: '位置演示', description: \`placement: \${placement.value}\`, placement: placement.value, type: 'info', }) }
</script>

<template>
  <div class="demo-col">
    <YpRadioGroup v-model="placement" option-type="button" size="sm">
      <YpRadioButton value="topLeft">Top Left</YpRadioButton>
      <YpRadioButton value="topRight">Top Right</YpRadioButton>
      <YpRadioButton value="bottomLeft">Bottom Left</YpRadioButton>
      <YpRadioButton value="bottomRight">Bottom Right</YpRadioButton>
    </YpRadioGroup>
    <YpButton @click="open">打开通知</YpButton>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Button, Notification, RadioButton, RadioGroup } from 'yp-ui'

import type { NotificationPlacement } from 'yp-shared'
const placement = ref('topRight')
function open() { Notification.open({ title: '位置演示', description: \`placement: \${placement.value}\`, placement: placement.value, type: 'info', }) }
</script>

<template>
  <div class="demo-col">
    <yp-radio-group v-model="placement" option-type="button" size="sm">
      <yp-radio-button value="topLeft">Top Left</yp-radio-button>
      <yp-radio-button value="topRight">Top Right</yp-radio-button>
      <yp-radio-button value="bottomLeft">Bottom Left</yp-radio-button>
      <yp-radio-button value="bottomRight">Bottom Right</yp-radio-button>
    </yp-radio-group>
    <yp-button @click="open">打开通知</yp-button>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}
</style>`,
  react: `import { useState } from 'react'
import { Button, Notification, RadioButton, RadioGroup } from 'yp-react'

export function Demo() {
  const [placement, setPlacement] = useState('topRight')
function open() { Notification.open({ title: '位置演示', description: \`placement: \${placement.value}\`, placement: placement.value, type: 'info', }) }
return (
    <>
      <div className="demo-col">
          <RadioGroup value={placement} onChange={setplacement} optionType="button" size="sm">
            <RadioButton value="topLeft">Top Left</RadioButton>
            <RadioButton value="topRight">Top Right</RadioButton>
            <RadioButton value="bottomLeft">Bottom Left</RadioButton>
            <RadioButton value="bottomRight">Bottom Right</RadioButton>
          </RadioGroup>
          <Button onClick={open}>打开通知</Button>
        </div>
    </>
  )
}`,
};
export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, Notification } from 'yp-plus'

function openDuration() { Notification.open({ title: '较长展示', description: '6 秒后关闭；也可 duration=0 常驻。', type: 'info', duration: 6000, })
}
function openPlain() { Notification.open({ title: '描边样式', description: 'variant / plain 白底描边。', type: 'success', plain: true, })
}
function openCustomIcon() { Notification.open({ title: '自定义图标', description: 'icon 可传 emoji / 组件 / 节点。', type: 'warning', icon: '🔔', })
}
function updateByKey() { Notification.open({ key: 'ntf-demo', title: '处理中', description: '请稍候…', type: 'info', duration: 5000, }) 
setTimeout(() => { Notification.open({ key: 'ntf-demo', title: '已完成', description: '同 key 已更新为成功。', type: 'success', duration: 3000, }) }, 1000)
}
</script>

<template>
  <div class="demo-row">
    <YpButton @click="openDuration">自定义时长</YpButton>
    <YpButton @click="openPlain">plain 描边</YpButton>
    <YpButton @click="openCustomIcon">自定义图标</YpButton>
    <YpButton @click="updateByKey">同 key 更新</YpButton>
    <YpButton @click="Notification.closeAll">关闭全部</YpButton>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>`,
  vue2: `<script>
import { Button, Notification } from 'yp-ui'

function openDuration() { Notification.open({ title: '较长展示', description: '6 秒后关闭；也可 duration=0 常驻。', type: 'info', duration: 6000, })
}
function openPlain() { Notification.open({ title: '描边样式', description: 'variant / plain 白底描边。', type: 'success', plain: true, })
}
function openCustomIcon() { Notification.open({ title: '自定义图标', description: 'icon 可传 emoji / 组件 / 节点。', type: 'warning', icon: '🔔', })
}
function updateByKey() { Notification.open({ key: 'ntf-demo', title: '处理中', description: '请稍候…', type: 'info', duration: 5000, }) 
setTimeout(() => { Notification.open({ key: 'ntf-demo', title: '已完成', description: '同 key 已更新为成功。', type: 'success', duration: 3000, }) }, 1000)
}
</script>

<template>
  <div class="demo-row">
    <yp-button @click="openDuration">自定义时长</yp-button>
    <yp-button @click="openPlain">plain 描边</yp-button>
    <yp-button @click="openCustomIcon">自定义图标</yp-button>
    <yp-button @click="updateByKey">同 key 更新</yp-button>
    <yp-button @click="Notification.closeAll">关闭全部</yp-button>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>`,
  react: `import { Button, Notification } from 'yp-react'

export function Demo() {
  function openDuration() { Notification.open({ title: '较长展示', description: '6 秒后关闭；也可 duration=0 常驻。', type: 'info', duration: 6000, })
  }
function openPlain() { Notification.open({ title: '描边样式', description: 'variant / plain 白底描边。', type: 'success', plain: true, })
  }
function openCustomIcon() { Notification.open({ title: '自定义图标', description: 'icon 可传 emoji / 组件 / 节点。', type: 'warning', icon: '🔔', })
  }
function updateByKey() { Notification.open({ key: 'ntf-demo', title: '处理中', description: '请稍候…', type: 'info', duration: 5000, }) 
setTimeout(() => { Notification.open({ key: 'ntf-demo', title: '已完成', description: '同 key 已更新为成功。', type: 'success', duration: 3000, }) }, 1000)
  }
return (
    <>
      <div className="demo-row">
          <Button onClick={openDuration}>自定义时长</Button>
          <Button onClick={openPlain}>plain 描边</Button>
          <Button onClick={openCustomIcon}>自定义图标</Button>
          <Button onClick={updateByKey}>同 key 更新</Button>
          <Button onClick={() => { Notification.closeAll }}>关闭全部</Button>
        </div>
    </>
  )
}`,
};
