import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { Breadcrumb } from 'yp-plus'

const items = [
  { title: "首页", href: "/" },
  { title: "列表", href: "/list" },
  { title: "详情" },
];
</script>

<template>
  <div class="demo-bc">
    <YpBreadcrumb :items="items" />
    <YpBreadcrumb
      :options="[
        { content: '页面1' },
        { content: '页面2' },
        { content: '页面3', href: 'https://tdesign.tencent.com/' },
      ]"
    />
  </div>
</template>

<style scoped>
.demo-bc {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>`,
  vue2: `<script>
import { Breadcrumb } from 'yp-ui'

const items = [
  { title: "首页", href: "/" },
  { title: "列表", href: "/list" },
  { title: "详情" },
];
</script>

<template>
  <div class="demo-bc">
    <yp-breadcrumb :items="items" />
    <yp-breadcrumb
      :options="[
        { content: '页面1' },
        { content: '页面2' },
        { content: '页面3', href: 'https://tdesign.tencent.com/' },
      ]"
    />
  </div>
</template>

<style scoped>
.demo-bc {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>`,
  react: `import { Breadcrumb } from 'yp-react'

export function Demo() {
  const items = [
    { title: "首页", href: "/" },
    { title: "列表", href: "/list" },
    { title: "详情" },
  ];
  return (
    <>
      <div className="demo-bc">
          <Breadcrumb items={items} />
          <Breadcrumb
            options={[
              { content: '页面1' },
              { content: '页面2' },
              { content: '页面3', href: 'https://tdesign.tencent.com/' },
            ]} />
        </div>
    </>
  )
}`,
};
export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { Breadcrumb } from 'yp-plus'

import { MENU_ICON_HOME, MENU_ICON_LIST } from 'yp-shared'
const SEP_CHEVRON = \`<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 3.5L10.5 8 6 12.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>\` const withIcon = [ { title: '首页', href: '/', icon: MENU_ICON_HOME }, { title: '列表', href: '/list', icon: MENU_ICON_LIST }, { title: '当前页' },
]
const longItems = [ { title: '首页', href: '/' }, { title: '页面2面包屑文案超长时悬浮显示文案全部信息', href: '/long', }, { title: '面包屑中文案过长时可缩略显示，鼠标hover时显示全部', maxWidth: 160, },
]
</script>

<template>
  <div class="demo-bc">
    <YpBreadcrumb
      :items="[{ title: '一级' }, { title: '二级' }, { title: '当前页' }]"
      separator=">"
    />
    <YpBreadcrumb :items="withIcon" :separator-icon="SEP_CHEVRON" />
    <YpBreadcrumb :items="longItems" max-item-width="150" />
  </div>
</template>

<style scoped>
.demo-bc {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>`,
  vue2: `<script>
import { Breadcrumb } from 'yp-ui'
import { MENU_ICON_HOME, MENU_ICON_LIST } from 'yp-shared'

const SEP_CHEVRON = \`<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 3.5L10.5 8 6 12.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>\` const withIcon = [ { title: '首页', href: '/', icon: MENU_ICON_HOME }, { title: '列表', href: '/list', icon: MENU_ICON_LIST }, { title: '当前页' },
]
const longItems = [ { title: '首页', href: '/' }, { title: '页面2面包屑文案超长时悬浮显示文案全部信息', href: '/long', }, { title: '面包屑中文案过长时可缩略显示，鼠标hover时显示全部', maxWidth: 160, },
]
</script>

<template>
  <div class="demo-bc">
    <yp-breadcrumb
      :items="[{ title: '一级' }, { title: '二级' }, { title: '当前页' }]"
      separator=">"
    />
    <yp-breadcrumb :items="withIcon" :separator-icon="SEP_CHEVRON" />
    <yp-breadcrumb :items="longItems" max-item-width="150" />
  </div>
</template>

<style scoped>
.demo-bc {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>`,
  react: `import { Breadcrumb } from 'yp-react'

export function Demo() {
  const SEP_CHEVRON = \`<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 3.5L10.5 8 6 12.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>\` const withIcon = [ { title: '首页', href: '/', icon: MENU_ICON_HOME }, { title: '列表', href: '/list', icon: MENU_ICON_LIST }, { title: '当前页' },
  ]
const longItems = [ { title: '首页', href: '/' }, { title: '页面2面包屑文案超长时悬浮显示文案全部信息', href: '/long', }, { title: '面包屑中文案过长时可缩略显示，鼠标hover时显示全部', maxWidth: 160, },
  ]
  return (
    <>
      <div className="demo-bc">
          <Breadcrumb
            items={[{ title: '一级' }, { title: '二级' }, { title: '当前页' }]}
            separator=">"
          />
          <Breadcrumb items={withIcon} separatorIcon={SEP_CHEVRON} />
          <Breadcrumb items={longItems} maxItemWidth="150" />
        </div>
    </>
  )
}`,
};
export const collapseCodes: DemoCodes = {
  vue3: `<script setup>
import { Breadcrumb } from 'yp-plus'

const items = [
  { title: "页面1", href: "/" },
  { title: "页面2", href: "/2" },
  { title: "页面3", href: "/3" },
  { title: "页面4", href: "/4" },
  { title: "页面5", href: "/5" },
  { title: "页面6", href: "/6" },
  { title: "页面7（禁用）", disabled: true },
  { title: "页面8" },
];
</script>

<template>
  <div class="demo-bc">
    <YpBreadcrumb
      :items="items"
      :max-items="5"
      :items-before-collapse="2"
      :items-after-collapse="1"
    />
    <YpBreadcrumb
      :options="items"
      :max-items="4"
      :items-before-collapse="1"
      :items-after-collapse="1"
    />
  </div>
</template>

<style scoped>
.demo-bc {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>`,
  vue2: `<script>
import { Breadcrumb } from 'yp-ui'

const items = [
  { title: "页面1", href: "/" },
  { title: "页面2", href: "/2" },
  { title: "页面3", href: "/3" },
  { title: "页面4", href: "/4" },
  { title: "页面5", href: "/5" },
  { title: "页面6", href: "/6" },
  { title: "页面7（禁用）", disabled: true },
  { title: "页面8" },
];
</script>

<template>
  <div class="demo-bc">
    <yp-breadcrumb
      :items="items"
      :max-items="5"
      :items-before-collapse="2"
      :items-after-collapse="1"
    />
    <yp-breadcrumb
      :options="items"
      :max-items="4"
      :items-before-collapse="1"
      :items-after-collapse="1"
    />
  </div>
</template>

<style scoped>
.demo-bc {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>`,
  react: `import { Breadcrumb } from 'yp-react'

export function Demo() {
  const items = [
    { title: "页面1", href: "/" },
    { title: "页面2", href: "/2" },
    { title: "页面3", href: "/3" },
    { title: "页面4", href: "/4" },
    { title: "页面5", href: "/5" },
    { title: "页面6", href: "/6" },
    { title: "页面7（禁用）", disabled: true },
    { title: "页面8" },
  ];
  return (
    <>
      <div className="demo-bc">
          <Breadcrumb
            items={items}
            maxItems={5}
            itemsBeforeCollapse={2}
            itemsAfterCollapse={1} />
          <Breadcrumb
            options={items}
            maxItems={4}
            itemsBeforeCollapse={1}
            itemsAfterCollapse={1} />
        </div>
    </>
  )
}`,
};
export const interactiveCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Breadcrumb } from 'yp-plus'

const count = ref(0)
const items = [ { title: '首页', to: '/' }, { title: '覆盖路由', to: '/menu', replace: true }, { title: '外链', href: 'https://tdesign.tencent.com/', target: '_blank', }, { title: '禁用项', href: '/x', disabled: true }, { title: '自定义点击', onClick: () => { count.value += 1 }, }, ]
function onClick(payload: { item: { title?: string } }) { if (payload.item.title === '自定义点击') return count.value += 1 }
</script>

<template>
  <div class="demo-bc">
    <YpBreadcrumb :items="items" @click="onClick" />
    <div class="demo-bc__hint">点击计数：{{ count }}</div>
  </div>
</template>

<style scoped>
.demo-bc {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.demo-bc__hint {
  font-size: 13px;
  color: var(--yp-color-text-secondary, rgba(0, 0, 0, 0.6));
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Breadcrumb } from 'yp-ui'

const count = ref(0)
const items = [ { title: '首页', to: '/' }, { title: '覆盖路由', to: '/menu', replace: true }, { title: '外链', href: 'https://tdesign.tencent.com/', target: '_blank', }, { title: '禁用项', href: '/x', disabled: true }, { title: '自定义点击', onClick: () => { count.value += 1 }, }, ]
function onClick(payload: { item: { title?: string } }) { if (payload.item.title === '自定义点击') return count.value += 1 }
</script>

<template>
  <div class="demo-bc">
    <yp-breadcrumb :items="items" @click="onClick" />
    <div class="demo-bc__hint">点击计数：{{ count }}</div>
  </div>
</template>

<style scoped>
.demo-bc {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.demo-bc__hint {
  font-size: 13px;
  color: var(--yp-color-text-secondary, rgba(0, 0, 0, 0.6));
}
</style>`,
  react: `import { useState } from 'react'
import { Breadcrumb } from 'yp-react'

export function Demo() {
  const [count, setCount] = useState(0)
const items = [ { title: '首页', to: '/' }, { title: '覆盖路由', to: '/menu', replace: true }, { title: '外链', href: 'https://tdesign.tencent.com/', target: '_blank', }, { title: '禁用项', href: '/x', disabled: true }, { title: '自定义点击', onClick: () => { count.value += 1 }, }, ]
function onClick(payload: { item: { title?: string } }) { if (payload.item.title === '自定义点击') return count.value += 1 }
return (
    <>
      <div className="demo-bc">
          <Breadcrumb items={items} onClick={onClick} />
          <div className="demo-bc__hint">点击计数：{{ count }}</div>
        </div>
    </>
  )
}`,
};
