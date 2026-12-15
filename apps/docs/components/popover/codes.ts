import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, Popover } from 'yp-plus'
</script>

<template>
  <div class="demo-row">
    <YpPopover title="标题" content="这是一段气泡卡片内容">
      <YpButton>点击打开</YpButton>
    </YpPopover>
    <YpPopover title="下方" content="placement=bottom" placement="bottom">
      <YpButton>bottom</YpButton>
    </YpPopover>
    <YpPopover title="左侧" content="placement=left" placement="left">
      <YpButton>left</YpButton>
    </YpPopover>
    <YpPopover title="右侧" content="placement=right" placement="right">
      <YpButton>right</YpButton>
    </YpPopover>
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
import { Button, Popover } from 'yp-ui'
</script>

<template>
  <div class="demo-row">
    <yp-popover title="标题" content="这是一段气泡卡片内容">
      <yp-button>点击打开</yp-button>
    </yp-popover>
    <yp-popover title="下方" content="placement=bottom" placement="bottom">
      <yp-button>bottom</yp-button>
    </yp-popover>
    <yp-popover title="左侧" content="placement=left" placement="left">
      <yp-button>left</yp-button>
    </yp-popover>
    <yp-popover title="右侧" content="placement=right" placement="right">
      <yp-button>right</yp-button>
    </yp-popover>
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
  react: `import { Button, Popover } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-row">
          <Popover title="标题" content="这是一段气泡卡片内容">
            <Button>点击打开</Button>
          </Popover>
          <Popover title="下方" content="placement=bottom" placement="bottom">
            <Button>bottom</Button>
          </Popover>
          <Popover title="左侧" content="placement=left" placement="left">
            <Button>left</Button>
          </Popover>
          <Popover title="右侧" content="placement=right" placement="right">
            <Button>right</Button>
          </Popover>
        </div>
    </>
  )
}`,
};

export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, Popover } from 'yp-plus'
</script>

<template>
  <div class="demo-row">
    <YpPopover title="悬停" content="hover 触发，可移入卡片" trigger="hover">
      <YpButton>悬停</YpButton>
    </YpPopover>
    <YpPopover title="聚焦" content="focus 触发" trigger="focus">
      <YpButton>聚焦</YpButton>
    </YpPopover>
    <YpPopover title="右键" content="contextmenu 触发" trigger="contextmenu">
      <YpButton>右键</YpButton>
    </YpPopover>
    <YpPopover title="禁用" content="不会打开" disabled>
      <YpButton disabled>禁用</YpButton>
    </YpPopover>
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
import { Button, Popover } from 'yp-ui'
</script>

<template>
  <div class="demo-row">
    <yp-popover title="悬停" content="hover 触发，可移入卡片" trigger="hover">
      <yp-button>悬停</yp-button>
    </yp-popover>
    <yp-popover title="聚焦" content="focus 触发" trigger="focus">
      <yp-button>聚焦</yp-button>
    </yp-popover>
    <yp-popover title="右键" content="contextmenu 触发" trigger="contextmenu">
      <yp-button>右键</yp-button>
    </yp-popover>
    <yp-popover title="禁用" content="不会打开" disabled>
      <yp-button disabled>禁用</yp-button>
    </yp-popover>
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
  react: `import { Button, Popover } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-row">
          <Popover title="悬停" content="hover 触发，可移入卡片" trigger="hover">
            <Button>悬停</Button>
          </Popover>
          <Popover title="聚焦" content="focus 触发" trigger="focus">
            <Button>聚焦</Button>
          </Popover>
          <Popover title="右键" content="contextmenu 触发" trigger="contextmenu">
            <Button>右键</Button>
          </Popover>
          <Popover title="禁用" content="不会打开" disabled>
            <Button disabled>禁用</Button>
          </Popover>
        </div>
    </>
  )
}`,
};

export const slotCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, Popover } from 'yp-plus'
</script>

<template>
  <div class="demo-row">
    <YpPopover title="自定义内容" :width="280">
      <template #content>
        <p style="margin: 0 0 8px">可放表单、链接等交互内容。</p>
        <YpButton size="small" type="primary">操作</YpButton>
      </template>
      <YpButton>插槽内容</YpButton>
    </YpPopover>
    <YpPopover content="无箭头" :show-arrow="false">
      <YpButton>无箭头</YpButton>
    </YpPopover>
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
import { Button, Popover } from 'yp-ui'
</script>

<template>
  <div class="demo-row">
    <yp-popover title="自定义内容" :width="280">
      <template #content>
        <p style="margin: 0 0 8px">可放表单、链接等交互内容。</p>
        <yp-button size="small" type="primary">操作</yp-button>
      </template>
      <yp-button>插槽内容</yp-button>
    </yp-popover>
    <yp-popover content="无箭头" :show-arrow="false">
      <yp-button>无箭头</yp-button>
    </yp-popover>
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
  react: `import { Button, Popover } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-row">
          <Popover title="自定义内容" width={280}>
            <>
              <p style="margin: 0 0 8px">可放表单、链接等交互内容。</p>
              <Button size="small" type="primary">操作</Button>
            </>
            <Button>插槽内容</Button>
          </Popover>
          <Popover content="无箭头" showArrow={false}>
            <Button>无箭头</Button>
          </Popover>
        </div>
    </>
  )
}`,
};
