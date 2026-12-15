import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { Layout, LayoutContent, LayoutFooter, LayoutHeader, LayoutSider, YpLayout, YpLayoutContent, YpLayoutFooter, YpLayoutHeader, YpLayoutSider } from 'yp-plus'
</script>

<template>
  <div class="layout-demo layout-demo--base">
    <!-- 1. 上-中-下 -->
    <div class="layout-demo__item">
      <YpLayout>
        <YpLayoutHeader>Header</YpLayoutHeader>
        <YpLayoutContent>Content</YpLayoutContent>
        <YpLayoutFooter>Footer</YpLayoutFooter>
      </YpLayout>
    </div>
    <!-- 2. Header + Aside + Content + Footer -->
    <div class="layout-demo__item">
      <YpLayout>
        <YpLayoutHeader>Header</YpLayoutHeader>
        <YpLayout has-sider>
          <YpLayoutSider :width="120">Aside</YpLayoutSider>
          <YpLayoutContent>Content</YpLayoutContent>
        </YpLayout>
        <YpLayoutFooter>Footer</YpLayoutFooter>
      </YpLayout>
    </div>
    <!-- 3. Header + Content + Aside + Footer -->
    <div class="layout-demo__item">
      <YpLayout>
        <YpLayoutHeader>Header</YpLayoutHeader>
        <YpLayout has-sider>
          <YpLayoutContent>Content</YpLayoutContent>
          <YpLayoutSider :width="120">Aside</YpLayoutSider>
        </YpLayout>
        <YpLayoutFooter>Footer</YpLayoutFooter>
      </YpLayout>
    </div>
    <!-- 4. Aside + Header / Content / Footer -->
    <div class="layout-demo__item">
      <YpLayout has-sider>
        <YpLayoutSider :width="120">Aside</YpLayoutSider>
        <YpLayout>
          <YpLayoutHeader>Header</YpLayoutHeader>
          <YpLayoutContent>Content</YpLayoutContent>
          <YpLayoutFooter>Footer</YpLayoutFooter>
        </YpLayout>
      </YpLayout>
    </div>
  </div>
</template>`,
  vue2: `<script>
import { Layout, LayoutContent, LayoutFooter, LayoutHeader, LayoutSider, YpLayout, YpLayoutContent, YpLayoutFooter, YpLayoutHeader, YpLayoutSider } from 'yp-ui'
</script>

<template>
  <div class="layout-demo layout-demo--base">
    <!-- 1. 上-中-下 -->
    <div class="layout-demo__item">
      <yp-layout>
        <yp-layout-header>Header</yp-layout-header>
        <yp-layout-content>Content</yp-layout-content>
        <yp-layout-footer>Footer</yp-layout-footer>
      </yp-layout>
    </div>
    <!-- 2. Header + Aside + Content + Footer -->
    <div class="layout-demo__item">
      <yp-layout>
        <yp-layout-header>Header</yp-layout-header>
        <yp-layout has-sider>
          <yp-layout-sider :width="120">Aside</yp-layout-sider>
          <yp-layout-content>Content</yp-layout-content>
        </yp-layout>
        <yp-layout-footer>Footer</yp-layout-footer>
      </yp-layout>
    </div>
    <!-- 3. Header + Content + Aside + Footer -->
    <div class="layout-demo__item">
      <yp-layout>
        <yp-layout-header>Header</yp-layout-header>
        <yp-layout has-sider>
          <yp-layout-content>Content</yp-layout-content>
          <yp-layout-sider :width="120">Aside</yp-layout-sider>
        </yp-layout>
        <yp-layout-footer>Footer</yp-layout-footer>
      </yp-layout>
    </div>
    <!-- 4. Aside + Header / Content / Footer -->
    <div class="layout-demo__item">
      <yp-layout has-sider>
        <yp-layout-sider :width="120">Aside</yp-layout-sider>
        <yp-layout>
          <yp-layout-header>Header</yp-layout-header>
          <yp-layout-content>Content</yp-layout-content>
          <yp-layout-footer>Footer</yp-layout-footer>
        </yp-layout>
      </yp-layout>
    </div>
  </div>
</template>`,
  react: `import { Layout, LayoutContent, LayoutFooter, LayoutHeader, LayoutSider, YpLayout, YpLayoutContent, YpLayoutFooter, YpLayoutHeader, YpLayoutSider } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="layout-demo layout-demo--base">
          
          <div className="layout-demo__item">
            <Layout>
              <LayoutHeader>Header</LayoutHeader>
              <LayoutContent>Content</LayoutContent>
              <LayoutFooter>Footer</LayoutFooter>
            </Layout>
          </div>
          
          <div className="layout-demo__item">
            <Layout>
              <LayoutHeader>Header</LayoutHeader>
              <Layout has-sider>
                <LayoutSider width={120}>Aside</LayoutSider>
                <LayoutContent>Content</LayoutContent>
              </Layout>
              <LayoutFooter>Footer</LayoutFooter>
            </Layout>
          </div>
          
          <div className="layout-demo__item">
            <Layout>
              <LayoutHeader>Header</LayoutHeader>
              <Layout has-sider>
                <LayoutContent>Content</LayoutContent>
                <LayoutSider width={120}>Aside</LayoutSider>
              </Layout>
              <LayoutFooter>Footer</LayoutFooter>
            </Layout>
          </div>
          
          <div className="layout-demo__item">
            <Layout has-sider>
              <LayoutSider width={120}>Aside</LayoutSider>
              <Layout>
                <LayoutHeader>Header</LayoutHeader>
                <LayoutContent>Content</LayoutContent>
                <LayoutFooter>Footer</LayoutFooter>
              </Layout>
            </Layout>
          </div>
        </div>
    </>
  )
}`,
};
export const siderCodes: DemoCodes = {
  vue3: `<script setup>
import { Layout, LayoutContent, LayoutFooter, LayoutHeader, LayoutSider, YpLayout, YpLayoutContent, YpLayoutFooter, YpLayoutHeader, YpLayoutSider } from 'yp-plus'
</script>

<template>
  <div class="layout-demo layout-demo--base">
    <div class="layout-demo__item">
      <YpLayout has-sider>
        <YpLayoutSider :width="120">Aside</YpLayoutSider>
        <YpLayout>
          <YpLayoutHeader>Header</YpLayoutHeader>
          <YpLayoutContent>Content</YpLayoutContent>
          <YpLayoutFooter>Footer</YpLayoutFooter>
        </YpLayout>
      </YpLayout>
    </div>
  </div>
</template>`,
  vue2: `<script>
import { Layout, LayoutContent, LayoutFooter, LayoutHeader, LayoutSider, YpLayout, YpLayoutContent, YpLayoutFooter, YpLayoutHeader, YpLayoutSider } from 'yp-ui'
</script>

<template>
  <div class="layout-demo layout-demo--base">
    <div class="layout-demo__item">
      <yp-layout has-sider>
        <yp-layout-sider :width="120">Aside</yp-layout-sider>
        <yp-layout>
          <yp-layout-header>Header</yp-layout-header>
          <yp-layout-content>Content</yp-layout-content>
          <yp-layout-footer>Footer</yp-layout-footer>
        </yp-layout>
      </yp-layout>
    </div>
  </div>
</template>`,
  react: `import { Layout, LayoutContent, LayoutFooter, LayoutHeader, LayoutSider, YpLayout, YpLayoutContent, YpLayoutFooter, YpLayoutHeader, YpLayoutSider } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="layout-demo layout-demo--base">
          <div className="layout-demo__item">
            <Layout has-sider>
              <LayoutSider width={120}>Aside</LayoutSider>
              <Layout>
                <LayoutHeader>Header</LayoutHeader>
                <LayoutContent>Content</LayoutContent>
                <LayoutFooter>Footer</LayoutFooter>
              </Layout>
            </Layout>
          </div>
        </div>
    </>
  )
}`,
};
export const topSiderCodes: DemoCodes = {
  vue3: `<script setup>
import { Layout, LayoutContent, LayoutFooter, LayoutHeader, LayoutSider, YpLayout, YpLayoutContent, YpLayoutFooter, YpLayoutHeader, YpLayoutSider } from 'yp-plus'
</script>

<template>
  <div class="layout-demo layout-demo--base">
    <div class="layout-demo__item">
      <YpLayout>
        <YpLayoutHeader>Header</YpLayoutHeader>
        <YpLayout has-sider>
          <YpLayoutSider :width="120">Aside</YpLayoutSider>
          <YpLayoutContent>Content</YpLayoutContent>
        </YpLayout>
        <YpLayoutFooter>Footer</YpLayoutFooter>
      </YpLayout>
    </div>
  </div>
</template>`,
  vue2: `<script>
import { Layout, LayoutContent, LayoutFooter, LayoutHeader, LayoutSider, YpLayout, YpLayoutContent, YpLayoutFooter, YpLayoutHeader, YpLayoutSider } from 'yp-ui'
</script>

<template>
  <div class="layout-demo layout-demo--base">
    <div class="layout-demo__item">
      <yp-layout>
        <yp-layout-header>Header</yp-layout-header>
        <yp-layout has-sider>
          <yp-layout-sider :width="120">Aside</yp-layout-sider>
          <yp-layout-content>Content</yp-layout-content>
        </yp-layout>
        <yp-layout-footer>Footer</yp-layout-footer>
      </yp-layout>
    </div>
  </div>
</template>`,
  react: `import { Layout, LayoutContent, LayoutFooter, LayoutHeader, LayoutSider, YpLayout, YpLayoutContent, YpLayoutFooter, YpLayoutHeader, YpLayoutSider } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="layout-demo layout-demo--base">
          <div className="layout-demo__item">
            <Layout>
              <LayoutHeader>Header</LayoutHeader>
              <Layout has-sider>
                <LayoutSider width={120}>Aside</LayoutSider>
                <LayoutContent>Content</LayoutContent>
              </Layout>
              <LayoutFooter>Footer</LayoutFooter>
            </Layout>
          </div>
        </div>
    </>
  )
}`,
};
export const customCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Layout, LayoutContent, LayoutHeader, Menu, YpLayout, YpLayoutContent, YpLayoutHeader, YpMenu } from 'yp-plus'

const selectedKeys = ref(['selected'])
const items = [ { key: 'selected', label: '已选内容' }, { key: 'menu1', label: '菜单内容一' }, { key: 'menu2', label: '菜单内容二' }, { key: 'menu3', label: '菜单内容三', disabled: true },
]
</script>

<template>
  <div class="layout-demo layout-demo--app">
    <YpLayout>
      <YpLayoutHeader height="64px" class="app-header">
        <div class="app-header__bar">
          <div class="app-logo">
            <span class="app-logo__mark" aria-hidden="true" />
            <span class="app-logo__text">YP UI</span>
          </div>
          <YpMenu
            class="app-head-menu"
            mode="horizontal"
            :items="items"
            v-model:selected-keys="selectedKeys"
          />
          <div class="app-ops" aria-label="操作">
            <button
              type="button"
              class="app-ops__btn"
              title="搜索"
              aria-label="搜索"
            >
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
              >
                <circle cx="11" cy="11" r="6.5" />
                <path d="M16.2 16.2L20 20" stroke-linecap="round" />
              </svg>
            </button>
            <button
              type="button"
              class="app-ops__btn"
              title="通知"
              aria-label="通知"
            >
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
              >
                <path
                  d="M6 17h12l-1.2-2.2a6.4 6.4 0 0 1-1-3.3V9.5a3.8 3.8 0 1 0-7.6 0v2a6.4 6.4 0 0 1-1 3.3L6 17z"
                  stroke-linejoin="round"
                />
                <path d="M10 17a2 2 0 0 0 4 0" stroke-linecap="round" />
              </svg>
            </button>
            <button
              type="button"
              class="app-ops__btn"
              title="首页"
              aria-label="首页"
            >
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
              >
                <path
                  d="M4 11.5L12 5l8 6.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path d="M7 10.5V19h10v-8.5" stroke-linejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </YpLayoutHeader>
      <YpLayoutContent class="app-content">
        <div class="app-content__panel">Content</div>
      </YpLayoutContent>
    </YpLayout>
  </div>
</template>`,
  vue2: `<script>
import { ref } from 'vue'
import { Layout, LayoutContent, LayoutHeader, Menu, YpLayout, YpLayoutContent, YpLayoutHeader, YpMenu } from 'yp-ui'

const selectedKeys = ref(['selected'])
const items = [ { key: 'selected', label: '已选内容' }, { key: 'menu1', label: '菜单内容一' }, { key: 'menu2', label: '菜单内容二' }, { key: 'menu3', label: '菜单内容三', disabled: true },
]
</script>

<template>
  <div class="layout-demo layout-demo--app">
    <yp-layout>
      <yp-layout-header height="64px" class="app-header">
        <div class="app-header__bar">
          <div class="app-logo">
            <span class="app-logo__mark" aria-hidden="true" />
            <span class="app-logo__text">YP UI</span>
          </div>
          <yp-menu
            class="app-head-menu"
            mode="horizontal"
            :items="items"
            v-model:selected-keys="selectedKeys"
          />
          <div class="app-ops" aria-label="操作">
            <button
              type="button"
              class="app-ops__btn"
              title="搜索"
              aria-label="搜索"
            >
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
              >
                <circle cx="11" cy="11" r="6.5" />
                <path d="M16.2 16.2L20 20" stroke-linecap="round" />
              </svg>
            </button>
            <button
              type="button"
              class="app-ops__btn"
              title="通知"
              aria-label="通知"
            >
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
              >
                <path
                  d="M6 17h12l-1.2-2.2a6.4 6.4 0 0 1-1-3.3V9.5a3.8 3.8 0 1 0-7.6 0v2a6.4 6.4 0 0 1-1 3.3L6 17z"
                  stroke-linejoin="round"
                />
                <path d="M10 17a2 2 0 0 0 4 0" stroke-linecap="round" />
              </svg>
            </button>
            <button
              type="button"
              class="app-ops__btn"
              title="首页"
              aria-label="首页"
            >
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
              >
                <path
                  d="M4 11.5L12 5l8 6.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path d="M7 10.5V19h10v-8.5" stroke-linejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </yp-layout-header>
      <yp-layout-content class="app-content">
        <div class="app-content__panel">Content</div>
      </yp-layout-content>
    </yp-layout>
  </div>
</template>`,
  react: `import { useState } from 'react'
import { Layout, LayoutContent, LayoutHeader, Menu, YpLayout, YpLayoutContent, YpLayoutHeader, YpMenu } from 'yp-react'

export function Demo() {
  const [selectedKeys, setSelectedKeys] = useState(['selected'])
const items = [ { key: 'selected', label: '已选内容' }, { key: 'menu1', label: '菜单内容一' }, { key: 'menu2', label: '菜单内容二' }, { key: 'menu3', label: '菜单内容三', disabled: true },
  ]
  return (
    <>
      <div className="layout-demo layout-demo--app">
          <Layout>
            <LayoutHeader height="64px" className="app-header">
              <div className="app-header__bar">
                <div className="app-logo">
                  <span className="app-logo__mark" aria-hidden="true" />
                  <span className="app-logo__text">YP UI</span>
                </div>
                <Menu
                  className="app-head-menu"
                  mode="horizontal"
                  items={items}
                  selectedKeys={selectedKeys} onSelectedKeysChange={setSelectedKeys} />
                <div className="app-ops" aria-label="操作">
                  <button
                    type="button"
                    className="app-ops__btn"
                    title="搜索"
                    aria-label="搜索"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                    >
                      <circle cx="11" cy="11" r="6.5" />
                      <path d="M16.2 16.2L20 20" stroke-linecap="round" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    className="app-ops__btn"
                    title="通知"
                    aria-label="通知"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                    >
                      <path
                        d="M6 17h12l-1.2-2.2a6.4 6.4 0 0 1-1-3.3V9.5a3.8 3.8 0 1 0-7.6 0v2a6.4 6.4 0 0 1-1 3.3L6 17z"
                        stroke-linejoin="round"
                      />
                      <path d="M10 17a2 2 0 0 0 4 0" stroke-linecap="round" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    className="app-ops__btn"
                    title="首页"
                    aria-label="首页"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                    >
                      <path
                        d="M4 11.5L12 5l8 6.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path d="M7 10.5V19h10v-8.5" stroke-linejoin="round" />
                    </svg>
                  </button>
                </div>
              </div>
            </LayoutHeader>
            <LayoutContent className="app-content">
              <div className="app-content__panel">Content</div>
            </LayoutContent>
          </Layout>
        </div>
    </>
  )
}`,
};
export const collapseCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Layout, LayoutContent, LayoutFooter, LayoutSider, Menu, YpLayout, YpLayoutContent, YpLayoutFooter, YpLayoutSider, YpMenu } from 'yp-plus'

const selectedKeys = ref(['dashboard'])
const collapsed = ref(false)
const items = [ { key: 'dashboard', label: '仪表盘' }, { key: 'resource', label: '资源列表' }, { key: 'root', label: '根目录' }, { key: 'schedule', label: '调度平台' }, { key: 'monitor', label: '精准监控' }, { key: 'message', label: '消息中心' }, { key: 'profile', label: '个人中心' }, { key: 'video', label: '视频区' }, { key: 'edit', label: '资源编辑' },
]
const year = new Date().getFullYear()
</script>

<template>
  <div class="layout-demo layout-demo--app">
    <YpLayout has-sider>
      <YpLayoutSider
        v-model:collapsed="collapsed"
        theme="light"
        bordered
        collapsible
        :width="232"
        :collapsed-width="64"
        class="app-sider"
      >
        <div
          class="app-logo app-logo--sider"
          :class="{ 'is-collapsed': collapsed }"
        >
          <span class="app-logo__mark" aria-hidden="true" />
          <span v-show="!collapsed" class="app-logo__text">YP UI</span>
        </div>
        <YpMenu
          class="app-side-menu"
          mode="vertical"
          :items="items"
          v-model:selected-keys="selectedKeys"
        />
      </YpLayoutSider>
      <YpLayout>
        <YpLayoutContent class="app-content">
          <div class="app-content__panel">Content</div>
        </YpLayoutContent>
        <YpLayoutFooter class="app-footer">
          Copyright @ 2019-{{ year }} YP. All Rights Reserved
        </YpLayoutFooter>
      </YpLayout>
    </YpLayout>
  </div>
</template>`,
  vue2: `<script>
import { ref } from 'vue'
import { Layout, LayoutContent, LayoutFooter, LayoutSider, Menu, YpLayout, YpLayoutContent, YpLayoutFooter, YpLayoutSider, YpMenu } from 'yp-ui'

const selectedKeys = ref(['dashboard'])
const collapsed = ref(false)
const items = [ { key: 'dashboard', label: '仪表盘' }, { key: 'resource', label: '资源列表' }, { key: 'root', label: '根目录' }, { key: 'schedule', label: '调度平台' }, { key: 'monitor', label: '精准监控' }, { key: 'message', label: '消息中心' }, { key: 'profile', label: '个人中心' }, { key: 'video', label: '视频区' }, { key: 'edit', label: '资源编辑' },
]
const year = new Date().getFullYear()
</script>

<template>
  <div class="layout-demo layout-demo--app">
    <yp-layout has-sider>
      <yp-layout-sider
        v-model:collapsed="collapsed"
        theme="light"
        bordered
        collapsible
        :width="232"
        :collapsed-width="64"
        class="app-sider"
      >
        <div
          class="app-logo app-logo--sider"
          :class="{ 'is-collapsed': collapsed }"
        >
          <span class="app-logo__mark" aria-hidden="true" />
          <span v-show="!collapsed" class="app-logo__text">YP UI</span>
        </div>
        <yp-menu
          class="app-side-menu"
          mode="vertical"
          :items="items"
          v-model:selected-keys="selectedKeys"
        />
      </yp-layout-sider>
      <yp-layout>
        <yp-layout-content class="app-content">
          <div class="app-content__panel">Content</div>
        </yp-layout-content>
        <yp-layout-footer class="app-footer">
          Copyright @ 2019-{{ year }} YP. All Rights Reserved
        </yp-layout-footer>
      </yp-layout>
    </yp-layout>
  </div>
</template>`,
  react: `import { useState } from 'react'
import { Layout, LayoutContent, LayoutFooter, LayoutSider, Menu, YpLayout, YpLayoutContent, YpLayoutFooter, YpLayoutSider, YpMenu } from 'yp-react'

export function Demo() {
  const [selectedKeys, setSelectedKeys] = useState(['dashboard'])
const [collapsed, setCollapsed] = useState(false)
const items = [ { key: 'dashboard', label: '仪表盘' }, { key: 'resource', label: '资源列表' }, { key: 'root', label: '根目录' }, { key: 'schedule', label: '调度平台' }, { key: 'monitor', label: '精准监控' }, { key: 'message', label: '消息中心' }, { key: 'profile', label: '个人中心' }, { key: 'video', label: '视频区' }, { key: 'edit', label: '资源编辑' },
  ]
const year = new Date().getFullYear()
  return (
    <>
      <div className="layout-demo layout-demo--app">
          <Layout has-sider>
            <LayoutSider
              collapsed={collapsed} onCollapsedChange={setCollapsed}
              theme="light"
              bordered
              collapsible
              width={232}
              collapsedWidth={64}
              className="app-sider"
            >
              <div
                className="app-logo app-logo--sider"
                :class="{ 'is-collapsed': collapsed }"
              >
                <span className="app-logo__mark" aria-hidden="true" />
                <span className="app-logo__text">YP UI</span>
              </div>
              <Menu
                className="app-side-menu"
                mode="vertical"
                items={items}
                selectedKeys={selectedKeys} onSelectedKeysChange={setSelectedKeys} />
            </LayoutSider>
            <Layout>
              <LayoutContent className="app-content">
                <div className="app-content__panel">Content</div>
              </LayoutContent>
              <LayoutFooter className="app-footer">
                Copyright @ 2019-{{ year }} YP. All Rights Reserved
              </LayoutFooter>
            </Layout>
          </Layout>
        </div>
    </>
  )
}`,
};
