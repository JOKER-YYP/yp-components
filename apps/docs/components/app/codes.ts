import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { App, Button } from 'yp-plus'
</script>

<template>
  <YpApp class="demo-app">
    <p class="title">应用根节点</p>
    <p class="desc">
      提供 <code>.yp-app</code> 基础排版重置，并作为反馈 API 的上下文容器。
    </p>
    <YpButton type="primary">在 App 内</YpButton>
  </YpApp>
</template>

<style scoped>
.demo-app {
  padding: 16px;
  border: 1px dashed var(--yp-color-border, #e5e5e5);
  border-radius: 8px;
  background: var(--yp-color-bg, #fff);
}
.title {
  margin: 0 0 8px;
  font-size: 16px;
  font-weight: 600;
}
.desc {
  margin: 0 0 12px;
  color: var(--yp-color-text-secondary, #666);
  font-size: 13px;
}
</style>`,
  vue2: `<script>
import { App, Button } from 'yp-ui'
</script>

<template>
  <yp-app class="demo-app">
    <p class="title">应用根节点</p>
    <p class="desc">
      提供 <code>.yp-app</code> 基础排版重置，并作为反馈 API 的上下文容器。
    </p>
    <yp-button type="primary">在 App 内</yp-button>
  </yp-app>
</template>

<style scoped>
.demo-app {
  padding: 16px;
  border: 1px dashed var(--yp-color-border, #e5e5e5);
  border-radius: 8px;
  background: var(--yp-color-bg, #fff);
}
.title {
  margin: 0 0 8px;
  font-size: 16px;
  font-weight: 600;
}
.desc {
  margin: 0 0 12px;
  color: var(--yp-color-text-secondary, #666);
  font-size: 13px;
}
</style>`,
  react: `import { App, Button } from 'yp-react'

export function Demo() {
  return (
    <>
      <App className="demo-app">
          <p className="title">应用根节点</p>
          <p className="desc">
            提供 <code>.yp-app</code> 基础排版重置，并作为反馈 API 的上下文容器。
          </p>
          <Button type="primary">在 App 内</Button>
        </App>
    </>
  )
}`,
};
export const useAppCodes: DemoCodes = {
  vue3: `<script setup>
import { App, Button, useApp } from 'yp-plus'

const { message, notification, modal } = useApp()
function openMessage() { message.success('来自 useApp.message')
}
function openNotification() { notification.info({ title: '通知', content: '来自 useApp.notification', })
}
function openModal() { modal.confirm({ title: '确认操作', content: '来自 useApp.modal.confirm', onOk: () => { message.success('已确认') }, })
}
</script>

<template>
  <YpApp> <div class="actions">
    <YpButton type="primary" @click="openMessage">Message</YpButton>
    <YpButton @click="openNotification">Notification</YpButton>
    <YpButton @click="openModal">Modal.confirm</YpButton>
  </div> </YpApp>
</template>

<style scoped>
.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
</style>`,
  vue2: `<script>
import { App, Button, useApp } from 'yp-ui'

const { message, notification, modal } = useApp()
function openMessage() { message.success('来自 useApp.message')
}
function openNotification() { notification.info({ title: '通知', content: '来自 useApp.notification', })
}
function openModal() { modal.confirm({ title: '确认操作', content: '来自 useApp.modal.confirm', onOk: () => { message.success('已确认') }, })
}
</script>

<template>
  <yp-app> <div class="actions">
    <yp-button type="primary" @click="openMessage">Message</yp-button>
    <yp-button @click="openNotification">Notification</yp-button>
    <yp-button @click="openModal">Modal.confirm</yp-button>
  </div> </yp-app>
</template>

<style scoped>
.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
</style>`,
  react: `import { App, Button, useApp } from 'yp-react'

export function Demo() {
  const { message, notification, modal } = useApp()
function openMessage() { message.success('来自 useApp.message')
  }
function openNotification() { notification.info({ title: '通知', content: '来自 useApp.notification', })
  }
function openModal() { modal.confirm({ title: '确认操作', content: '来自 useApp.modal.confirm', onOk: () => { message.success('已确认') }, })
  }
return (
    <>
      <App> <div className="actions">
          <Button type="primary" onClick={openMessage}>Message</Button>
          <Button onClick={openNotification}>Notification</Button>
          <Button onClick={openModal}>Modal.confirm</Button>
        </div> </App>
    </>
  )
}`,
};
export const configCodes: DemoCodes = {
  vue3: `<script setup>
import { App, Button, Message } from 'yp-plus'
</script>

<template>
  <YpApp
    :message="{ max: 2, duration: 2500, placement: 'bottom' }"
    :notification="{ placement: 'bottomRight', duration: 3000 }"
  >
    <div class="actions">
      <YpButton
        type="primary"
        @click="Message.info('底部消息 · max=2 · duration=2500')"
      >
        打开 Message
      </YpButton>
      <YpButton @click="Message.success('可连点观察 maxCount')"
        >再开一条</YpButton
      >
    </div>
    <p class="tip">
      通过 <code>message</code> /
      <code>notification</code> 写入全局反馈配置（Ant App / EP
      ConfigProvider.message）。
    </p>
  </YpApp>
</template>

<style scoped>
.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.tip {
  margin: 12px 0 0;
  font-size: 12px;
  color: var(--yp-color-text-secondary, #666);
}
</style>`,
  vue2: `<script>
import { App, Button, Message } from 'yp-ui'
</script>

<template>
  <yp-app
    :message="{ max: 2, duration: 2500, placement: 'bottom' }"
    :notification="{ placement: 'bottomRight', duration: 3000 }"
  >
    <div class="actions">
      <yp-button
        type="primary"
        @click="Message.info('底部消息 · max=2 · duration=2500')"
      >
        打开 Message
      </yp-button>
      <yp-button @click="Message.success('可连点观察 maxCount')"
        >再开一条</yp-button
      >
    </div>
    <p class="tip">
      通过 <code>message</code> /
      <code>notification</code> 写入全局反馈配置（Ant App / EP
      ConfigProvider.message）。
    </p>
  </yp-app>
</template>

<style scoped>
.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.tip {
  margin: 12px 0 0;
  font-size: 12px;
  color: var(--yp-color-text-secondary, #666);
}
</style>`,
  react: `import { App, Button, Message } from 'yp-react'

export function Demo() {
  return (
    <>
      <App
          message={{ max: 2, duration: 2500, placement: 'bottom' }}
          notification={{ placement: 'bottomRight', duration: 3000 }}
        >
          <div className="actions">
            <Button
              type="primary"
              onClick={() => { Message.info('底部消息 · max=2 · duration=2500') }}
            >
              打开 Message
            </Button>
            <Button onClick={() => { Message.success('可连点观察 maxCount') }}
              >再开一条</Button
            >
          </div>
          <p className="tip">
            通过 <code>message</code> /
            <code>notification</code> 写入全局反馈配置（Ant App / EP
            ConfigProvider.message）。
          </p>
        </App>
    </>
  )
}`,
};
