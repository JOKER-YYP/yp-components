import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Button, Menu } from 'yp-plus'

import { MENU_ICON_DASHBOARD, MENU_ICON_SERVER, MENU_ICON_USER,
} from 'yp-shared'
const value = ref('profile')
const expanded = ref(['user'])
const items = [ { key: 'dashboard', label: '仪表盘', icon: MENU_ICON_DASHBOARD }, { key: 'user', label: '个人中心', icon: MENU_ICON_USER, children: [ { key: 'profile', label: '个人资料' }, { key: 'account', label: '账号管理', children: [ { key: 'security', label: '安全设置' }, { key: 'notify', label: '消息通知' }, ], }, ], }, { key: 'resource', label: '资源列表', icon: MENU_ICON_SERVER }, { key: 'disabled', label: '禁用菜单', icon: MENU_ICON_SERVER, disabled: true },
]
</script>

<template>
  <div class="demo-side">
    <YpMenu
      v-model="value"
      v-model:expanded="expanded"
      :items="items"
      :width="['232px', '64px']"
      expand-mutex
    >
      <template #logo> <strong class="demo-logo">YP Design</strong> </template>
      <template #operations>
        <YpButton size= "sm"
variant="outline">操作</YpButton>
      </template>
    </YpMenu>
  </div>
</template>

<style scoped>
.demo-side {
  height: 420px;
  border: 1px solid var(--yp-color-border, #e7e7e7);
  border-radius: 8px;
  overflow: hidden;
  background: #fff;
}
.demo-logo {
  font-size: 16px;
  color: var(--yp-color-primary, #0052d9);
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Button, Menu } from 'yp-ui'
import { MENU_ICON_DASHBOARD, MENU_ICON_SERVER, MENU_ICON_USER, } from 'yp-shared'

const value = ref('profile')
const expanded = ref(['user'])
const items = [ { key: 'dashboard', label: '仪表盘', icon: MENU_ICON_DASHBOARD }, { key: 'user', label: '个人中心', icon: MENU_ICON_USER, children: [ { key: 'profile', label: '个人资料' }, { key: 'account', label: '账号管理', children: [ { key: 'security', label: '安全设置' }, { key: 'notify', label: '消息通知' }, ], }, ], }, { key: 'resource', label: '资源列表', icon: MENU_ICON_SERVER }, { key: 'disabled', label: '禁用菜单', icon: MENU_ICON_SERVER, disabled: true },
]
</script>

<template>
  <div class="demo-side">
    <yp-menu
      v-model="value"
      v-model:expanded="expanded"
      :items="items"
      :width="['232px', '64px']"
      expand-mutex
    >
      <template #logo> <strong class="demo-logo">YP Design</strong> </template>
      <template #operations>
        <yp-button size= "sm"
variant="outline">操作</yp-button>
      </template>
    </yp-menu>
  </div>
</template>

<style scoped>
.demo-side {
  height: 420px;
  border: 1px solid var(--yp-color-border, #e7e7e7);
  border-radius: 8px;
  overflow: hidden;
  background: #fff;
}
.demo-logo {
  font-size: 16px;
  color: var(--yp-color-primary, #0052d9);
}
</style>`,
  react: `import { useState } from 'react'
import { Button, Menu } from 'yp-react'

export function Demo() {
  const [value, setValue] = useState('profile')
const [expanded, setExpanded] = useState(['user'])
  } from 'yp-shared'
  const items = [ { key: 'dashboard', label: '仪表盘', icon: MENU_ICON_DASHBOARD }, { key: 'user', label: '个人中心', icon: MENU_ICON_USER, children: [ { key: 'profile', label: '个人资料' }, { key: 'account', label: '账号管理', children: [ { key: 'security', label: '安全设置' }, { key: 'notify', label: '消息通知' }, ], }, ], }, { key: 'resource', label: '资源列表', icon: MENU_ICON_SERVER }, { key: 'disabled', label: '禁用菜单', icon: MENU_ICON_SERVER, disabled: true },
  ]
  return (
    <>
      <div className="demo-side">
          <Menu
            value={value} onChange={setvalue}
            expanded={expanded} onExpandedChange={setExpanded}
            items={items}
            width={['232px', '64px']}
            expand-mutex
          >
            <> <strong className="demo-logo">YP Design</strong> </>
            <>
              <Button size= "sm"
variant="outline">操作</Button>
            </>
          </Menu>
        </div>
    </>
  )
}`,
};
export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Button, Menu } from 'yp-plus'

import { MENU_ICON_HOME } from 'yp-shared'
const lightValue = ref('home')
const darkValue = ref('home')
const items = [ { key: 'home', label: '首页', icon: MENU_ICON_HOME }, { key: 'docs', label: '文档', children: [ { key: 'guide', label: '指南' }, { key: 'api', label: 'API' }, ], }, { key: 'about', label: '关于' }, { key: 'disabled', label: '禁用', disabled: true },
]
</script>

<template>
  <div class="demo-head">
    <YpMenu
      v-model="lightValue"
      mode="horizontal"
      theme="light"
      expand-type="popup"
      :items="items"
    >
      <template #logo> <span class="demo-logo">YP</span> </template>
      <template #operations>
        <YpButton size= "sm"
variant="text">搜索</YpButton>
        <YpButton size= "sm"
variant="text">消息</YpButton>
      </template>
    </YpMenu>
    <div class="demo-head__gap" />
    <YpMenu
      v-model="darkValue"
      mode="horizontal"
      theme="dark"
      expand-type="popup"
      :items="items"
    >
      <template #logo>
        <span class="demo-logo demo-logo--dark">YP</span>
      </template>
      <template #operations> <span class="demo-ops">操作区</span> </template>
    </YpMenu>
  </div>
</template>

<style scoped>
.demo-head {
  border: 1px solid var(--yp-color-border, #e7e7e7);
  border-radius: 8px;
  overflow: visible;
}
.demo-head__gap {
  height: 16px;
  background: var(--yp-color-bg-page, #f5f5f5);
}
.demo-logo {
  display: inline-flex;
  align-items: center;
  height: 32px;
  font-size: 16px;
  font-weight: 600;
  line-height: 32px;
  color: var(--yp-color-primary, #0052d9);
}
.demo-logo--dark {
  color: #fff;
}
.demo-ops {
  display: inline-flex;
  align-items: center;
  height: 32px;
  color: rgba(255, 255, 255, 0.7);
  font-size: 13px;
  line-height: 32px;
  padding-right: 8px;
} /* 顶栏操作按钮与菜单项同高 */
.demo-head :deep(.yp-menu--head .yp-menu__operations .yp-btn) {
  height: 32px;
  min-height: 32px;
  padding-top: 0;
  padding-bottom: 0;
  line-height: 32px;
  display: inline-flex;
  align-items: center;
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Button, Menu } from 'yp-ui'
import { MENU_ICON_HOME } from 'yp-shared'

const lightValue = ref('home')
const darkValue = ref('home')
const items = [ { key: 'home', label: '首页', icon: MENU_ICON_HOME }, { key: 'docs', label: '文档', children: [ { key: 'guide', label: '指南' }, { key: 'api', label: 'API' }, ], }, { key: 'about', label: '关于' }, { key: 'disabled', label: '禁用', disabled: true },
]
</script>

<template>
  <div class="demo-head">
    <yp-menu
      v-model="lightValue"
      mode="horizontal"
      theme="light"
      expand-type="popup"
      :items="items"
    >
      <template #logo> <span class="demo-logo">YP</span> </template>
      <template #operations>
        <yp-button size= "sm"
variant="text">搜索</yp-button>
        <yp-button size= "sm"
variant="text">消息</yp-button>
      </template>
    </yp-menu>
    <div class="demo-head__gap" />
    <yp-menu
      v-model="darkValue"
      mode="horizontal"
      theme="dark"
      expand-type="popup"
      :items="items"
    >
      <template #logo>
        <span class="demo-logo demo-logo--dark">YP</span>
      </template>
      <template #operations> <span class="demo-ops">操作区</span> </template>
    </yp-menu>
  </div>
</template>

<style scoped>
.demo-head {
  border: 1px solid var(--yp-color-border, #e7e7e7);
  border-radius: 8px;
  overflow: visible;
}
.demo-head__gap {
  height: 16px;
  background: var(--yp-color-bg-page, #f5f5f5);
}
.demo-logo {
  display: inline-flex;
  align-items: center;
  height: 32px;
  font-size: 16px;
  font-weight: 600;
  line-height: 32px;
  color: var(--yp-color-primary, #0052d9);
}
.demo-logo--dark {
  color: #fff;
}
.demo-ops {
  display: inline-flex;
  align-items: center;
  height: 32px;
  color: rgba(255, 255, 255, 0.7);
  font-size: 13px;
  line-height: 32px;
  padding-right: 8px;
} /* 顶栏操作按钮与菜单项同高 */
.demo-head :deep(.yp-menu--head .yp-menu__operations .yp-btn) {
  height: 32px;
  min-height: 32px;
  padding-top: 0;
  padding-bottom: 0;
  line-height: 32px;
  display: inline-flex;
  align-items: center;
}
</style>`,
  react: `import { useState } from 'react'
import { Button, Menu } from 'yp-react'

export function Demo() {
  const [lightValue, setLightValue] = useState('home')
const [darkValue, setDarkValue] = useState('home')
const items = [ { key: 'home', label: '首页', icon: MENU_ICON_HOME }, { key: 'docs', label: '文档', children: [ { key: 'guide', label: '指南' }, { key: 'api', label: 'API' }, ], }, { key: 'about', label: '关于' }, { key: 'disabled', label: '禁用', disabled: true },
  ]
  return (
    <>
      <div className="demo-head">
          <Menu
            value={lightValue} onChange={setlightValue}
            mode="horizontal"
            theme="light"
            expandType="popup"
            items={items}
          >
            <> <span className="demo-logo">YP</span> </>
            <>
              <Button size= "sm"
variant="text">搜索</Button>
              <Button size= "sm"
variant="text">消息</Button>
            </>
          </Menu>
          <div className="demo-head__gap" />
          <Menu
            value={darkValue} onChange={setdarkValue}
            mode="horizontal"
            theme="dark"
            expandType="popup"
            items={items}
          >
            <>
              <span className="demo-logo demo-logo--dark">YP</span>
            </>
            <> <span className="demo-ops">操作区</span> </>
          </Menu>
        </div>
    </>
  )
}`,
};
export const collapsedCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Button, Menu } from 'yp-plus'

import { MENU_ICON_DASHBOARD, MENU_ICON_SETTING, MENU_ICON_TEAM, } from 'yp-shared'
const collapsed = ref(true)
const value = ref('dash')
// 折叠态不要预展开，否则 popup 会被裁切
const expanded = ref([])
const items = [
  { key: 'dash', label: '仪表盘', icon: MENU_ICON_DASHBOARD },
  {
    key: 'team',
    label: '团队',
    icon: MENU_ICON_TEAM,
    children: [
      { key: 'members', label: '成员' },
      { key: 'roles', label: '角色' },
    ],
  },
  { key: 'settings', label: '设置', icon: MENU_ICON_SETTING },
]
</script>

<template>
  <div class="demo-collapse">
    <YpButton size="sm" variant="outline" @click="collapsed = !collapsed">
      {{ collapsed ? '展开' : '收起' }}
    </YpButton>
    <div class="demo-collapse__frame" :class="{ 'is-collapsed': collapsed }">
      <YpMenu
        v-model="value"
        v-model:expanded="expanded"
        :collapsed="collapsed"
        :width="['232px', '64px']"
        expand-type="normal"
        :items="items"
      >
        <template #logo>
          <strong class="demo-brand">
            <span class="demo-brand__mark">YP</span>
            <span class="demo-brand__name"> Design</span>
          </strong>
        </template>
      </YpMenu>
    </div>
  </div>
</template>

<style scoped>
.demo-collapse {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}
.demo-collapse__frame {
  width: 232px;
  height: 360px;
  border: 1px solid var(--yp-color-border, #e7e7e7);
  border-radius: 8px;
  background: #fff;
  overflow: hidden;
  transition: width 0.28s cubic-bezier(0.38, 0, 0.24, 1);
}
.demo-collapse__frame.is-collapsed {
  width: 64px; /* 折叠浮层需要露出 */
  overflow: visible;
}
.demo-brand {
  display: inline-flex;
  align-items: center;
  max-width: 100%;
  overflow: hidden;
  white-space: nowrap;
  font-size: 16px;
  line-height: 24px;
}
.demo-brand__mark {
  flex-shrink: 0;
}
.demo-brand__name {
  display: inline-block;
  max-width: 6em;
  overflow: hidden;
  white-space: nowrap;
  opacity: 1;
  transition: max-width 0.28s cubic-bezier(0.38, 0, 0.24, 1), opacity 0.18s ease;
}
.demo-collapse__frame.is-collapsed .demo-brand__name {
  max-width: 0;
  opacity: 0;
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Button, Menu } from 'yp-ui'
import { MENU_ICON_DASHBOARD, MENU_ICON_SETTING, MENU_ICON_TEAM, } from 'yp-shared'

const collapsed = ref(true)
const value = ref('dash') // 折叠态不要预展开，否则 popup 会被裁切成右侧白条 const expanded = ref([])
const items = [ { key: 'dash', label: '仪表盘', icon: MENU_ICON_DASHBOARD }, { key: 'team', label: '团队', icon: MENU_ICON_TEAM, children: [ { key: 'members', label: '成员' }, { key: 'roles', label: '角色' }, ], }, { key: 'settings', label: '设置', icon: MENU_ICON_SETTING }, ]
</script>

<template>
  <div class="demo-collapse">
    <yp-button size= "sm"
variant="outline" @click="collapsed = !collapsed">
      {{ collapsed ? "展开" : "收起" }}
    </yp-button>
    <div class="demo-collapse__frame" :class="{ 'is-collapsed': collapsed }">
      <yp-menu
        v-model="value"
        v-model:expanded="expanded"
        :collapsed="collapsed"
        :width="['232px', '64px']"
        expand-type="normal"
        :items="items"
      >
        <template #logo>
          <strong class="demo-brand">
            <span class="demo-brand__mark">YP</span>
            <span class="demo-brand__name"> Design</span>
          </strong>
        </template>
      </yp-menu>
    </div>
  </div>
</template>

<style scoped>
.demo-collapse {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}
.demo-collapse__frame {
  width: 232px;
  height: 360px;
  border: 1px solid var(--yp-color-border, #e7e7e7);
  border-radius: 8px;
  background: #fff;
  overflow: hidden;
  transition: width 0.28s cubic-bezier(0.38, 0, 0.24, 1);
}
.demo-collapse__frame.is-collapsed {
  width: 64px; /* 折叠浮层需要露出 */
  overflow: visible;
}
.demo-brand {
  display: inline-flex;
  align-items: center;
  max-width: 100%;
  overflow: hidden;
  white-space: nowrap;
  font-size: 16px;
  line-height: 24px;
}
.demo-brand__mark {
  flex-shrink: 0;
}
.demo-brand__name {
  display: inline-block;
  max-width: 6em;
  overflow: hidden;
  white-space: nowrap;
  opacity: 1;
  transition: max-width 0.28s cubic-bezier(0.38, 0, 0.24, 1), opacity 0.18s ease;
}
.demo-collapse__frame.is-collapsed .demo-brand__name {
  max-width: 0;
  opacity: 0;
}
</style>`,
  react: `import { useState } from 'react'
import { Button, Menu } from 'yp-react'

export function Demo() {
  const [collapsed, setCollapsed] = useState(true)
const [value, setValue] = useState('dash')
const [expanded, setExpanded] = useState([])
  // 折叠态不要预展开，否则 popup 会被裁切成右侧白条 const items = [ { key: 'dash', label: '仪表盘', icon: MENU_ICON_DASHBOARD }, { key: 'team', label: '团队', icon: MENU_ICON_TEAM, children: [ { key: 'members', label: '成员' }, { key: 'roles', label: '角色' }, ], }, { key: 'settings', label: '设置', icon: MENU_ICON_SETTING }, ]
  return (
    <>
      <div className="demo-collapse">
          <Button size= "sm"
variant="outline" onClick={() => { collapsed = !collapsed }}>
            {{ collapsed ? "展开" : "收起" }}
          </Button>
          <div className="demo-collapse__frame" :class="{ 'is-collapsed': collapsed }">
            <Menu
              value={value} onChange={setvalue}
              expanded={expanded} onExpandedChange={setExpanded}
              collapsed={collapsed}
              width={['232px', '64px']}
              expandType="normal"
              items={items}
            >
              <>
                <strong className="demo-brand">
                  <span className="demo-brand__mark">YP</span>
                  <span className="demo-brand__name"> Design</span>
                </strong>
              </>
            </Menu>
          </div>
        </div>
    </>
  )
}`,
};
export const themeCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Menu } from 'yp-plus'

import { MENU_ICON_CHART, MENU_ICON_LIST } from 'yp-shared'
const value = ref('1')
const expanded = ref(['sub'])
const items = [ { key: '1', label: '概况', icon: MENU_ICON_CHART }, { key: 'sub', label: '列表页', icon: MENU_ICON_LIST, children: [ { key: '2', label: '基础列表' }, { key: '3', label: '卡片列表' }, ], }, { type: 'divider' }, { type: 'group', key: 'g1', groupTitle: '分组', children: [ { key: '4', label: '表单页' }, { key: '5', label: '危险项', danger: true }, ], }, ]
</script>

<template>
  <div class="demo-dark">
    <YpMenu
      v-model="value"
      v-model:expanded="expanded"
      theme="dark"
      expand-mutex
      :width="232"
      :items="items"
    >
      <template #logo> <strong class="demo-logo">暗色侧栏</strong> </template>
      <template #operations> <span class="demo-ops">底部操作</span> </template>
    </YpMenu>
  </div>
</template>

<style scoped>
.demo-dark {
  height: 480px;
  border-radius: 8px;
  overflow: hidden;
  background: #242424;
}
.demo-logo,
.demo-ops {
  color: rgba(255, 255, 255, 0.9);
  font-size: 14px;
}
.demo-ops {
  opacity: 0.65;
  font-size: 12px;
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Menu } from 'yp-ui'
import { MENU_ICON_CHART, MENU_ICON_LIST } from 'yp-shared'

const value = ref('1')
const expanded = ref(['sub'])
const items = [ { key: '1', label: '概况', icon: MENU_ICON_CHART }, { key: 'sub', label: '列表页', icon: MENU_ICON_LIST, children: [ { key: '2', label: '基础列表' }, { key: '3', label: '卡片列表' }, ], }, { type: 'divider' }, { type: 'group', key: 'g1', groupTitle: '分组', children: [ { key: '4', label: '表单页' }, { key: '5', label: '危险项', danger: true }, ], }, ]
</script>

<template>
  <div class="demo-dark">
    <yp-menu
      v-model="value"
      v-model:expanded="expanded"
      theme="dark"
      expand-mutex
      :width="232"
      :items="items"
    >
      <template #logo> <strong class="demo-logo">暗色侧栏</strong> </template>
      <template #operations> <span class="demo-ops">底部操作</span> </template>
    </yp-menu>
  </div>
</template>

<style scoped>
.demo-dark {
  height: 480px;
  border-radius: 8px;
  overflow: hidden;
  background: #242424;
}
.demo-logo,
.demo-ops {
  color: rgba(255, 255, 255, 0.9);
  font-size: 14px;
}
.demo-ops {
  opacity: 0.65;
  font-size: 12px;
}
</style>`,
  react: `import { useState } from 'react'
import { Menu } from 'yp-react'

export function Demo() {
  const [value, setValue] = useState('1')
const [expanded, setExpanded] = useState(['sub'])
const items = [ { key: '1', label: '概况', icon: MENU_ICON_CHART }, { key: 'sub', label: '列表页', icon: MENU_ICON_LIST, children: [ { key: '2', label: '基础列表' }, { key: '3', label: '卡片列表' }, ], }, { type: 'divider' }, { type: 'group', key: 'g1', groupTitle: '分组', children: [ { key: '4', label: '表单页' }, { key: '5', label: '危险项', danger: true }, ], }, ]
  return (
    <>
      <div className="demo-dark">
          <Menu
            value={value} onChange={setvalue}
            expanded={expanded} onExpandedChange={setExpanded}
            theme="dark"
            expand-mutex
            width={232}
            items={items}
          >
            <> <strong className="demo-logo">暗色侧栏</strong> </>
            <> <span className="demo-ops">底部操作</span> </>
          </Menu>
        </div>
    </>
  )
}`,
};
