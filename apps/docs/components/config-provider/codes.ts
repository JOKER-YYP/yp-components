import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, ConfigProvider, Input } from 'yp-plus'
</script>

<template>
  <YpConfigProvider size="lg">
    <div class="demo-row">
      <YpButton theme="primary">大号按钮</YpButton>
      <YpInput placeholder="继承 size=lg" style="width: 200px" />
    </div>
  </YpConfigProvider>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}
</style>`,
  vue2: `<script>
import { Button, ConfigProvider, Input } from 'yp-ui'
</script>

<template>
  <yp-config-provider size="lg">
    <div class="demo-row">
      <yp-button theme="primary">大号按钮</yp-button>
      <yp-input placeholder="继承 size=lg" style="width: 200px" />
    </div>
  </yp-config-provider>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}
</style>`,
  react: `import { Button, ConfigProvider, Input } from 'yp-react'

export function Demo() {
  return (
    <>
      <ConfigProvider size="lg">
          <div className="demo-row">
            <Button theme="primary">大号按钮</Button>
            <Input placeholder="继承 size=lg" style={{ width: 200 }} />
          </div>
        </ConfigProvider>
    </>
  )
}`,
};

export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, ConfigProvider, Input } from 'yp-plus'
</script>

<template>
  <YpConfigProvider theme="dark">
    <div class="dark-panel">
      <YpButton theme="primary">暗色主题</YpButton>
      <YpInput placeholder="暗色下输入框" style="width: 200px" />
    </div>
  </YpConfigProvider>
</template>

<style scoped>
.dark-panel {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
  padding: 16px;
  border-radius: 8px;
  background: var(--yp-bg-color-page, #141414);
}
</style>`,
  vue2: `<script>
import { Button, ConfigProvider, Input } from 'yp-ui'
</script>

<template>
  <yp-config-provider theme="dark">
    <div class="dark-panel">
      <yp-button theme="primary">暗色主题</yp-button>
      <yp-input placeholder="暗色下输入框" style="width: 200px" />
    </div>
  </yp-config-provider>
</template>

<style scoped>
.dark-panel {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
  padding: 16px;
  border-radius: 8px;
  background: var(--yp-bg-color-page, #141414);
}
</style>`,
  react: `import { Button, ConfigProvider, Input } from 'yp-react'

export function Demo() {
  return (
    <>
      <ConfigProvider theme="dark">
          <div className="dark-panel">
            <Button theme="primary">暗色主题</Button>
            <Input placeholder="暗色下输入框" style={{ width: 200 }} />
          </div>
        </ConfigProvider>
    </>
  )
}`,
};

export const tokenCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, ConfigProvider, Input } from 'yp-plus'
</script>

<template>
  <YpConfigProvider
    :theme="{
      mode: 'light',
      token: { colorPrimary: '#0d9488', borderRadius: 10 },
      cssVar: true,
    }"
  >
    <div class="demo-row">
      <YpButton theme="primary">Token 主色</YpButton>
      <YpInput placeholder="圆角与主色变量" style="width: 220px" />
    </div>
  </YpConfigProvider>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}
</style>`,
  vue2: `<script>
import { Button, ConfigProvider, Input } from 'yp-ui'
</script>

<template>
  <yp-config-provider
    :theme="{
      mode: 'light',
      token: { colorPrimary: '#0d9488', borderRadius: 10 },
      cssVar: true,
    }"
  >
    <div class="demo-row">
      <yp-button theme="primary">Token 主色</yp-button>
      <yp-input placeholder="圆角与主色变量" style="width: 220px" />
    </div>
  </yp-config-provider>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}
</style>`,
  react: `import { Button, ConfigProvider, Input } from 'yp-react'

export function Demo() {
  return (
    <>
      <ConfigProvider
          theme={{
            mode: 'light',
            token: { colorPrimary: '#0d9488', borderRadius: 10 },
            cssVar: true,
          }}
        >
          <div className="demo-row">
            <Button theme="primary">Token 主色</Button>
            <Input placeholder="圆角与主色变量" style={{ width: 220 }} />
          </div>
        </ConfigProvider>
    </>
  )
}`,
};

export const directionCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, ConfigProvider, Input } from 'yp-plus'
</script>

<template>
  <YpConfigProvider direction="rtl">
    <div class="demo-row">
      <YpButton theme="primary">RTL 按钮</YpButton>
      <YpInput placeholder="从右到左" style="width: 200px" />
    </div>
  </YpConfigProvider>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}
</style>`,
  vue2: `<script>
import { Button, ConfigProvider, Input } from 'yp-ui'
</script>

<template>
  <yp-config-provider direction="rtl">
    <div class="demo-row">
      <yp-button theme="primary">RTL 按钮</yp-button>
      <yp-input placeholder="从右到左" style="width: 200px" />
    </div>
  </yp-config-provider>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}
</style>`,
  react: `import { Button, ConfigProvider, Input } from 'yp-react'

export function Demo() {
  return (
    <>
      <ConfigProvider direction="rtl">
          <div className="demo-row">
            <Button theme="primary">RTL 按钮</Button>
            <Input placeholder="从右到左" style={{ width: 200 }} />
          </div>
        </ConfigProvider>
    </>
  )
}`,
};

export const disabledCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, ConfigProvider, Input } from 'yp-plus'
</script>

<template>
  <YpConfigProvider component-disabled>
    <div class="demo-row">
      <YpButton theme="primary">全局禁用</YpButton>
      <YpInput placeholder="不可编辑" style="width: 200px" />
    </div>
  </YpConfigProvider>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}
</style>`,
  vue2: `<script>
import { Button, ConfigProvider, Input } from 'yp-ui'
</script>

<template>
  <yp-config-provider component-disabled>
    <div class="demo-row">
      <yp-button theme="primary">全局禁用</yp-button>
      <yp-input placeholder="不可编辑" style="width: 200px" />
    </div>
  </yp-config-provider>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}
</style>`,
  react: `import { Button, ConfigProvider, Input } from 'yp-react'

export function Demo() {
  return (
    <>
      <ConfigProvider component-disabled>
          <div className="demo-row">
            <Button theme="primary">全局禁用</Button>
            <Input placeholder="不可编辑" style={{ width: 200 }} />
          </div>
        </ConfigProvider>
    </>
  )
}`,
};

export const nestedCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, ConfigProvider, Input } from 'yp-plus'
</script>

<template>
  <YpConfigProvider size="lg" :theme="{ token: { colorPrimary: '#1677ff' } }">
    <div class="stack">
      <div class="demo-row">
        <span class="label">外层 lg</span>
        <YpButton theme="primary">外层</YpButton>
        <YpInput placeholder="外层尺寸" style="width: 160px" />
      </div>
      <YpConfigProvider
        size="sm"
        :theme="{ token: { colorPrimary: '#d4380d' } }"
      >
        <div class="demo-row inner">
          <span class="label">内层 sm + 覆盖色</span>
          <YpButton theme="primary">内层</YpButton>
          <YpInput placeholder="内层尺寸" style="width: 160px" />
        </div>
      </YpConfigProvider>
    </div>
  </YpConfigProvider>
</template>

<style scoped>
.stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}
.inner {
  padding: 12px;
  border-radius: 8px;
  background: var(--yp-bg-color-container, #fafafa);
}
.label {
  min-width: 140px;
  color: var(--yp-text-color-secondary, #666);
  font-size: 13px;
}
</style>`,
  vue2: `<script>
import { Button, ConfigProvider, Input } from 'yp-ui'
</script>

<template>
  <yp-config-provider size="lg" :theme="{ token: { colorPrimary: '#1677ff' } }">
    <div class="stack">
      <div class="demo-row">
        <span class="label">外层 lg</span>
        <yp-button theme="primary">外层</yp-button>
        <yp-input placeholder="外层尺寸" style="width: 160px" />
      </div>
      <yp-config-provider
        size="sm"
        :theme="{ token: { colorPrimary: '#d4380d' } }"
      >
        <div class="demo-row inner">
          <span class="label">内层 sm + 覆盖色</span>
          <yp-button theme="primary">内层</yp-button>
          <yp-input placeholder="内层尺寸" style="width: 160px" />
        </div>
      </yp-config-provider>
    </div>
  </yp-config-provider>
</template>

<style scoped>
.stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}
.inner {
  padding: 12px;
  border-radius: 8px;
  background: var(--yp-bg-color-container, #fafafa);
}
.label {
  min-width: 140px;
  color: var(--yp-text-color-secondary, #666);
  font-size: 13px;
}
</style>`,
  react: `import { Button, ConfigProvider, Input } from 'yp-react'

export function Demo() {
  return (
    <>
      <ConfigProvider size="lg" theme={{ token: { colorPrimary: '#1677ff' } }}>
          <div className="stack">
            <div className="demo-row">
              <span className="label">外层 lg</span>
              <Button theme="primary">外层</Button>
              <Input placeholder="外层尺寸" style={{ width: 160 }} />
            </div>
            <ConfigProvider
              size="sm"
              theme={{ token: { colorPrimary: '#d4380d' } }}
            >
              <div className="demo-row inner">
                <span className="label">内层 sm + 覆盖色</span>
                <Button theme="primary">内层</Button>
                <Input placeholder="内层尺寸" style={{ width: 160 }} />
              </div>
            </ConfigProvider>
          </div>
        </ConfigProvider>
    </>
  )
}`,
};
