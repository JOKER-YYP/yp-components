import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, Message } from 'yp-plus'
</script>

<template>
  <div class="demo-row">
    <YpButton @click="Message.info('这是一条普通提示')">普通提示</YpButton>
    <YpButton @click="Message.success('操作成功')">成功</YpButton>
    <YpButton @click="Message.warning('请注意')">警告</YpButton>
    <YpButton theme="danger" @click="Message.error('出错了')">错误</YpButton>
    <YpButton @click="Message.primary('主题色提示')">Primary</YpButton>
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
import { Button, Message } from 'yp-ui'
</script>

<template>
  <div class="demo-row">
    <yp-button @click="Message.info('这是一条普通提示')">普通提示</yp-button>
    <yp-button @click="Message.success('操作成功')">成功</yp-button>
    <yp-button @click="Message.warning('请注意')">警告</yp-button>
    <yp-button theme="danger" @click="Message.error('出错了')">错误</yp-button>
    <yp-button @click="Message.primary('主题色提示')">Primary</yp-button>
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
  react: `import { Button, Message } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-row">
          <Button onClick={() => { Message.info('这是一条普通提示') }}>普通提示</Button>
          <Button onClick={() => { Message.success('操作成功') }}>成功</Button>
          <Button onClick={() => { Message.warning('请注意') }}>警告</Button>
          <Button theme="danger" onClick={() => { Message.error('出错了') }}>错误</Button>
          <Button onClick={() => { Message.primary('主题色提示') }}>Primary</Button>
        </div>
    </>
  )
}`,
};
export const closableCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, Message } from 'yp-plus'

function openClosable() { Message.open({ content: '可手动关闭的消息', type: 'info', showClose: true, }) }
function openForever() { Message.open({ content: 'duration=0，需手动关闭', type: 'warning', duration: 0, closable: true, }) }
</script>

<template>
  <div class="demo-row">
    <YpButton @click="openClosable">可关闭</YpButton>
    <YpButton @click="openForever">不自动关闭</YpButton>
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
import { Button, Message } from 'yp-ui'

function openClosable() { Message.open({ content: '可手动关闭的消息', type: 'info', showClose: true, }) }
function openForever() { Message.open({ content: 'duration=0，需手动关闭', type: 'warning', duration: 0, closable: true, }) }
</script>

<template>
  <div class="demo-row">
    <yp-button @click="openClosable">可关闭</yp-button>
    <yp-button @click="openForever">不自动关闭</yp-button>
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
  react: `import { Button, Message } from 'yp-react'

export function Demo() {
  function openClosable() { Message.open({ content: '可手动关闭的消息', type: 'info', showClose: true, }) }
function openForever() { Message.open({ content: 'duration=0，需手动关闭', type: 'warning', duration: 0, closable: true, }) }
return (
    <>
      <div className="demo-row">
          <Button onClick={openClosable}>可关闭</Button>
          <Button onClick={openForever}>不自动关闭</Button>
        </div>
    </>
  )
}`,
};
export const durationCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, Message } from 'yp-plus'

function showLoading() { const close = Message.loading('加载中...', { duration: 0 }) 
setTimeout(() => { close()
  
Message.success('加载完成') }, 2000) }
</script>

<template>
  <div class="demo-row">
    <YpButton @click="Message.open({ content: '5 秒后关闭', duration: 5000 })">
      自定义时长 5s
    </YpButton>
    <YpButton @click="showLoading">Loading</YpButton>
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
import { Button, Message } from 'yp-ui'

function showLoading() { const close = Message.loading('加载中...', { duration: 0 }) 
setTimeout(() => { close()
  
Message.success('加载完成') }, 2000) }
</script>

<template>
  <div class="demo-row">
    <yp-button @click="Message.open({ content: '5 秒后关闭', duration: 5000 })">
      自定义时长 5s
    </yp-button>
    <yp-button @click="showLoading">Loading</yp-button>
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
  react: `import { Button, Message } from 'yp-react'

export function Demo() {
  function showLoading() { const close = Message.loading('加载中...', { duration: 0 }) 
setTimeout(() => { close()
    
Message.success('加载完成') }, 2000) }
return (
    <>
      <div className="demo-row">
          <Button onClick={() => { Message.open({ content: '5 秒后关闭', duration: 5000 }) }}>
            自定义时长 5s
          </Button>
          <Button onClick={showLoading}>Loading</Button>
        </div>
    </>
  )
}`,
};
export const placementCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Button, Message, RadioButton, RadioGroup } from 'yp-plus'

import type { MessagePlacement } from 'yp-shared'
const placement = ref('top')
function open() { Message.open({ content: \`placement: \${placement.value}\`, placement: placement.value, type: 'info', }) }
</script>

<template>
  <div class="demo-col">
    <YpRadioGroup v-model="placement" option-type="button" size="sm">
      <YpRadioButton value="top">Top</YpRadioButton>
      <YpRadioButton value="topLeft">Top Left</YpRadioButton>
      <YpRadioButton value="topRight">Top Right</YpRadioButton>
      <YpRadioButton value="bottom">Bottom</YpRadioButton>
      <YpRadioButton value="bottomLeft">Bottom Left</YpRadioButton>
      <YpRadioButton value="bottomRight">Bottom Right</YpRadioButton>
      <YpRadioButton value="center">Center</YpRadioButton>
    </YpRadioGroup>
    <YpButton @click="open">打开消息</YpButton>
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
import { Button, Message, RadioButton, RadioGroup } from 'yp-ui'

import type { MessagePlacement } from 'yp-shared'
const placement = ref('top')
function open() { Message.open({ content: \`placement: \${placement.value}\`, placement: placement.value, type: 'info', }) }
</script>

<template>
  <div class="demo-col">
    <yp-radio-group v-model="placement" option-type="button" size="sm">
      <yp-radio-button value="top">Top</yp-radio-button>
      <yp-radio-button value="topLeft">Top Left</yp-radio-button>
      <yp-radio-button value="topRight">Top Right</yp-radio-button>
      <yp-radio-button value="bottom">Bottom</yp-radio-button>
      <yp-radio-button value="bottomLeft">Bottom Left</yp-radio-button>
      <yp-radio-button value="bottomRight">Bottom Right</yp-radio-button>
      <yp-radio-button value="center">Center</yp-radio-button>
    </yp-radio-group>
    <yp-button @click="open">打开消息</yp-button>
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
import { Button, Message, RadioButton, RadioGroup } from 'yp-react'

export function Demo() {
  const [placement, setPlacement] = useState('top')
function open() { Message.open({ content: \`placement: \${placement.value}\`, placement: placement.value, type: 'info', }) }
return (
    <>
      <div className="demo-col">
          <RadioGroup value={placement} onChange={setplacement} optionType="button" size="sm">
            <RadioButton value="top">Top</RadioButton>
            <RadioButton value="topLeft">Top Left</RadioButton>
            <RadioButton value="topRight">Top Right</RadioButton>
            <RadioButton value="bottom">Bottom</RadioButton>
            <RadioButton value="bottomLeft">Bottom Left</RadioButton>
            <RadioButton value="bottomRight">Bottom Right</RadioButton>
            <RadioButton value="center">Center</RadioButton>
          </RadioGroup>
          <Button onClick={open}>打开消息</Button>
        </div>
    </>
  )
}`,
};
export const variantCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, Message } from 'yp-plus'

function openFilled() { Message.info('填充浅色底（默认）') }
function openPlain() { Message.open({ content: '白底描边样式（EP plain）', type: 'info', plain: true, }) }
function openPlainTypes() { Message.open({ content: '成功', type: 'success', variant: 'plain' }) 
Message.open({ content: '警告', type: 'warning', variant: 'plain' }) 
Message.open({ content: '错误', type: 'error', variant: 'plain' }) }
</script>

<template>
  <div class="demo-row">
    <YpButton @click="openFilled">填充样式（默认）</YpButton>
    <YpButton @click="openPlain">描边样式 plain</YpButton>
    <YpButton @click="openPlainTypes">plain 各类型</YpButton>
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
import { Button, Message } from 'yp-ui'

function openFilled() { Message.info('填充浅色底（默认）') }
function openPlain() { Message.open({ content: '白底描边样式（EP plain）', type: 'info', plain: true, }) }
function openPlainTypes() { Message.open({ content: '成功', type: 'success', variant: 'plain' }) 
Message.open({ content: '警告', type: 'warning', variant: 'plain' }) 
Message.open({ content: '错误', type: 'error', variant: 'plain' }) }
</script>

<template>
  <div class="demo-row">
    <yp-button @click="openFilled">填充样式（默认）</yp-button>
    <yp-button @click="openPlain">描边样式 plain</yp-button>
    <yp-button @click="openPlainTypes">plain 各类型</yp-button>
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
  react: `import { Button, Message } from 'yp-react'

export function Demo() {
  function openFilled() { Message.info('填充浅色底（默认）') }
function openPlain() { Message.open({ content: '白底描边样式（EP plain）', type: 'info', plain: true, }) }
function openPlainTypes() { Message.open({ content: '成功', type: 'success', variant: 'plain' }) 
Message.open({ content: '警告', type: 'warning', variant: 'plain' }) 
Message.open({ content: '错误', type: 'error', variant: 'plain' }) }
return (
    <>
      <div className="demo-row">
          <Button onClick={openFilled}>填充样式（默认）</Button>
          <Button onClick={openPlain}>描边样式 plain</Button>
          <Button onClick={openPlainTypes}>plain 各类型</Button>
        </div>
    </>
  )
}`,
};
export const iconCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, Message } from 'yp-plus'

function openEmoji() { Message.open({ content: '自定义图标（emoji）', type: 'success', icon: '🎉', }) }
function openHide() { Message.open({ content: '无图标提示', type: 'info', icon: false, }) }
</script>

<template>
  <div class="demo-row">
    <YpButton @click="Message.info('默认 SVG 图标')">默认图标</YpButton>
    <YpButton @click="openEmoji">自定义 emoji</YpButton>
    <YpButton @click="openHide">隐藏图标</YpButton>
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
import { Button, Message } from 'yp-ui'

function openEmoji() { Message.open({ content: '自定义图标（emoji）', type: 'success', icon: '🎉', }) }
function openHide() { Message.open({ content: '无图标提示', type: 'info', icon: false, }) }
</script>

<template>
  <div class="demo-row">
    <yp-button @click="Message.info('默认 SVG 图标')">默认图标</yp-button>
    <yp-button @click="openEmoji">自定义 emoji</yp-button>
    <yp-button @click="openHide">隐藏图标</yp-button>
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
  react: `import { Button, Message } from 'yp-react'

export function Demo() {
  function openEmoji() { Message.open({ content: '自定义图标（emoji）', type: 'success', icon: '🎉', }) }
function openHide() { Message.open({ content: '无图标提示', type: 'info', icon: false, }) }
return (
    <>
      <div className="demo-row">
          <Button onClick={() => { Message.info('默认 SVG 图标') }}>默认图标</Button>
          <Button onClick={openEmoji}>自定义 emoji</Button>
          <Button onClick={openHide}>隐藏图标</Button>
        </div>
    </>
  )
}`,
};
export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, Message } from 'yp-plus'

function updateByKey() { Message.open({ key: 'demo-key', content: '第一条内容', type: 'info', duration: 4000 }) 
setTimeout(() => { Message.open({ key: 'demo-key', content: '已更新为成功状态', type: 'success', duration: 3000 }) }, 800)
}
function setMax() { Message.config({ maxCount: 2 }) 
Message.info('消息 1') 
Message.success('消息 2') 
Message.warning('消息 3（会挤掉最早的）')
}
</script>

<template>
  <div class="demo-row">
    <YpButton @click="updateByKey">同 key 更新</YpButton>
    <YpButton @click="setMax">maxCount=2</YpButton>
    <YpButton @click="Message.closeAll">关闭全部</YpButton>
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
import { Button, Message } from 'yp-ui'

function updateByKey() { Message.open({ key: 'demo-key', content: '第一条内容', type: 'info', duration: 4000 }) 
setTimeout(() => { Message.open({ key: 'demo-key', content: '已更新为成功状态', type: 'success', duration: 3000 }) }, 800)
}
function setMax() { Message.config({ maxCount: 2 }) 
Message.info('消息 1') 
Message.success('消息 2') 
Message.warning('消息 3（会挤掉最早的）')
}
</script>

<template>
  <div class="demo-row">
    <yp-button @click="updateByKey">同 key 更新</yp-button>
    <yp-button @click="setMax">maxCount=2</yp-button>
    <yp-button @click="Message.closeAll">关闭全部</yp-button>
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
  react: `import { Button, Message } from 'yp-react'

export function Demo() {
  function updateByKey() { Message.open({ key: 'demo-key', content: '第一条内容', type: 'info', duration: 4000 }) 
setTimeout(() => { Message.open({ key: 'demo-key', content: '已更新为成功状态', type: 'success', duration: 3000 }) }, 800)
  }
function setMax() { Message.config({ maxCount: 2 }) 
Message.info('消息 1') 
Message.success('消息 2') 
Message.warning('消息 3（会挤掉最早的）')
  }
return (
    <>
      <div className="demo-row">
          <Button onClick={updateByKey}>同 key 更新</Button>
          <Button onClick={setMax}>maxCount=2</Button>
          <Button onClick={() => { Message.closeAll }}>关闭全部</Button>
        </div>
    </>
  )
}`,
};
