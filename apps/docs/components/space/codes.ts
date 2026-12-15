import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, Space } from 'yp-plus'
</script>

<template>
  <YpSpace>
    <YpButton>默认</YpButton> <YpButton theme="primary">主要</YpButton>
    <YpButton theme= "success"
variant="outline">成功</YpButton>
  </YpSpace>
</template>`,
  vue2: `<script>
import { Button, Space } from 'yp-ui'
</script>

<template>
  <yp-space>
    <yp-button>默认</yp-button> <yp-button theme="primary">主要</yp-button>
    <yp-button theme= "success"
variant="outline">成功</yp-button>
  </yp-space>
</template>`,
  react: `import { Button, Space } from 'yp-react'

export function Demo() {
  return (
    <>
      <Space>
          <Button>默认</Button> <Button theme="primary">主要</Button>
          <Button theme= "success"
variant="outline">成功</Button>
        </Space>
    </>
  )
}`,
};

export const verticalCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, Space } from 'yp-plus'
</script>

<template>
  <YpSpace direction="vertical">
    <YpButton theme="primary" block style="width: 160px">按钮 A</YpButton>
    <YpButton block style="width: 160px">按钮 B</YpButton>
    <YpButton theme= "danger"
variant="outline" block style="width: 160px"
      >按钮 C</YpButton
    >
  </YpSpace>
</template>`,
  vue2: `<script>
import { Button, Space } from 'yp-ui'
</script>

<template>
  <yp-space direction="vertical">
    <yp-button theme="primary" block style="width: 160px">按钮 A</yp-button>
    <yp-button block style="width: 160px">按钮 B</yp-button>
    <yp-button theme= "danger"
variant="outline" block style="width: 160px"
      >按钮 C</yp-button
    >
  </yp-space>
</template>`,
  react: `import { Button, Space } from 'yp-react'

export function Demo() {
  return (
    <>
      <Space direction="vertical">
          <Button theme="primary" block style={{ width: 160 }}>按钮 A</Button>
          <Button block style={{ width: 160 }}>按钮 B</Button>
          <Button theme= "danger"
variant="outline" block style={{ width: 160 }}
            >按钮 C</Button
          >
        </Space>
    </>
  )
}`,
};

export const sizeCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, Space } from 'yp-plus'
</script>

<template>
  <YpSpace direction="vertical" size="large">
    <YpSpace :size="8">
      <YpButton size="sm">8px</YpButton> <YpButton size="sm">自定义</YpButton>
    </YpSpace>
    <YpSpace size="small">
      <YpButton size="sm">small</YpButton> <YpButton size="sm">8px</YpButton>
    </YpSpace>
    <YpSpace size="medium">
      <YpButton>medium</YpButton> <YpButton>16px</YpButton>
    </YpSpace>
    <YpSpace size="large">
      <YpButton>large</YpButton> <YpButton>24px</YpButton>
    </YpSpace>
    <YpSpace :size="[24, 8]" wrap style="max-width: 280px">
      <YpButton v-for="i in 6" :key="i" size="sm">项 {{ i }}</YpButton>
    </YpSpace>
  </YpSpace>
</template>`,
  vue2: `<script>
import { Button, Space } from 'yp-ui'
</script>

<template>
  <yp-space direction="vertical" size="large">
    <yp-space :size="8">
      <yp-button size="sm">8px</yp-button> <yp-button size="sm">自定义</yp-button>
    </yp-space>
    <yp-space size="small">
      <yp-button size="sm">small</yp-button> <yp-button size="sm">8px</yp-button>
    </yp-space>
    <yp-space size="medium">
      <yp-button>medium</yp-button> <yp-button>16px</yp-button>
    </yp-space>
    <yp-space size="large">
      <yp-button>large</yp-button> <yp-button>24px</yp-button>
    </yp-space>
    <yp-space :size="[24, 8]" wrap style="max-width: 280px">
      <yp-button v-for="i in 6" :key="i" size="sm">项 {{ i }}</yp-button>
    </yp-space>
  </yp-space>
</template>`,
  react: `import { Button, Space } from 'yp-react'

export function Demo() {
  return (
    <>
      <Space direction="vertical" size="large">
          <Space size={8}>
            <Button size="sm">8px</Button> <Button size="sm">自定义</Button>
          </Space>
          <Space size="small">
            <Button size="sm">small</Button> <Button size="sm">8px</Button>
          </Space>
          <Space size="medium">
            <Button>medium</Button> <Button>16px</Button>
          </Space>
          <Space size="large">
            <Button>large</Button> <Button>24px</Button>
          </Space>
          <Space size={[24, 8]} wrap style={{ width: 280 }}>
            <Button vFor="i in 6" key={i} size="sm">项 {{ i }}</Button>
          </Space>
        </Space>
    </>
  )
}`,
};

export const alignCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, Space } from 'yp-plus'
</script>

<template>
  <div class="align-demos">
    <YpSpace align="start" class="box">
      <span>start</span> <YpButton>按钮</YpButton>
      <div class="block" />
    </YpSpace>
    <YpSpace align="center" class="box">
      <span>center</span> <YpButton>按钮</YpButton>
      <div class="block" />
    </YpSpace>
    <YpSpace align="end" class="box">
      <span>end</span> <YpButton>按钮</YpButton>
      <div class="block" />
    </YpSpace>
    <YpSpace align="baseline" class="box">
      <span>baseline</span> <YpButton>按钮</YpButton>
      <div class="block" />
    </YpSpace>
  </div>
</template>

<style scoped>
.align-demos {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.box {
  padding: 12px;
  border: 1px dashed var(--yp-color-border);
}
.block {
  width: 48px;
  height: 48px;
  background: var(--yp-color-bg-subtle);
  border-radius: var(--yp-radius-sm);
}
</style>`,
  vue2: `<script>
import { Button, Space } from 'yp-ui'
</script>

<template>
  <div class="align-demos">
    <yp-space align="start" class="box">
      <span>start</span> <yp-button>按钮</yp-button>
      <div class="block" />
    </yp-space>
    <yp-space align="center" class="box">
      <span>center</span> <yp-button>按钮</yp-button>
      <div class="block" />
    </yp-space>
    <yp-space align="end" class="box">
      <span>end</span> <yp-button>按钮</yp-button>
      <div class="block" />
    </yp-space>
    <yp-space align="baseline" class="box">
      <span>baseline</span> <yp-button>按钮</yp-button>
      <div class="block" />
    </yp-space>
  </div>
</template>

<style scoped>
.align-demos {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.box {
  padding: 12px;
  border: 1px dashed var(--yp-color-border);
}
.block {
  width: 48px;
  height: 48px;
  background: var(--yp-color-bg-subtle);
  border-radius: var(--yp-radius-sm);
}
</style>`,
  react: `import { Button, Space } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="align-demos">
          <Space align="start" className="box">
            <span>start</span> <Button>按钮</Button>
            <div className="block" />
          </Space>
          <Space align="center" className="box">
            <span>center</span> <Button>按钮</Button>
            <div className="block" />
          </Space>
          <Space align="end" className="box">
            <span>end</span> <Button>按钮</Button>
            <div className="block" />
          </Space>
          <Space align="baseline" className="box">
            <span>baseline</span> <Button>按钮</Button>
            <div className="block" />
          </Space>
        </div>
    </>
  )
}`,
};

export const wrapCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, Space } from 'yp-plus'
</script>

<template>
  <YpSpace wrap style="max-width: 360px">
    <YpButton v-for="i in 12" :key="i" size="sm">按钮 {{ i }}</YpButton>
  </YpSpace>
</template>`,
  vue2: `<script>
import { Button, Space } from 'yp-ui'
</script>

<template>
  <yp-space wrap style="max-width: 360px">
    <yp-button v-for="i in 12" :key="i" size="sm">按钮 {{ i }}</yp-button>
  </yp-space>
</template>`,
  react: `import { Button, Space } from 'yp-react'

export function Demo() {
  return (
    <>
      <Space wrap style={{ width: 360 }}>
          <Button vFor="i in 12" key={i} size="sm">按钮 {{ i }}</Button>
        </Space>
    </>
  )
}`,
};

export const separatorCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, Divider, Space } from 'yp-plus'
</script>

<template>
  <YpSpace direction="vertical" size="large">
    <YpSpace separator="|">
      <YpButton variant="text">链接</YpButton>
      <YpButton variant="text">链接</YpButton>
      <YpButton variant="text">链接</YpButton>
    </YpSpace>
    <YpSpace>
      <YpButton variant="text">首页</YpButton>
      <template #separator> <YpDivider direction="vertical" /> </template>
      <YpButton variant="text">文档</YpButton>
      <YpButton variant="text">组件</YpButton>
    </YpSpace>
  </YpSpace>
</template>`,
  vue2: `<script>
import { Button, Divider, Space } from 'yp-ui'
</script>

<template>
  <yp-space direction="vertical" size="large">
    <yp-space separator="|">
      <yp-button variant="text">链接</yp-button>
      <yp-button variant="text">链接</yp-button>
      <yp-button variant="text">链接</yp-button>
    </yp-space>
    <yp-space>
      <yp-button variant="text">首页</yp-button>
      <template #separator> <yp-divider direction="vertical" /> </template>
      <yp-button variant="text">文档</yp-button>
      <yp-button variant="text">组件</yp-button>
    </yp-space>
  </yp-space>
</template>`,
  react: `import { Button, Divider, Space } from 'yp-react'

export function Demo() {
  return (
    <>
      <Space direction="vertical" size="large">
          <Space separator="|">
            <Button variant="text">链接</Button>
            <Button variant="text">链接</Button>
            <Button variant="text">链接</Button>
          </Space>
          <Space>
            <Button variant="text">首页</Button>
            <> <Divider direction="vertical" /> </>
            <Button variant="text">文档</Button>
            <Button variant="text">组件</Button>
          </Space>
        </Space>
    </>
  )
}`,
};

export const fillCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, Space } from 'yp-plus'
</script>

<template>
  <YpSpace fill wrap :fill-ratio="48" style="width: 100%">
    <YpButton>填充项 1</YpButton> <YpButton theme="primary">填充项 2</YpButton>
    <YpButton>填充项 3</YpButton> <YpButton>填充项 4</YpButton>
  </YpSpace>
</template>`,
  vue2: `<script>
import { Button, Space } from 'yp-ui'
</script>

<template>
  <yp-space fill wrap :fill-ratio="48" style="width: 100%">
    <yp-button>填充项 1</yp-button> <yp-button theme="primary">填充项 2</yp-button>
    <yp-button>填充项 3</yp-button> <yp-button>填充项 4</yp-button>
  </yp-space>
</template>`,
  react: `import { Button, Space } from 'yp-react'

export function Demo() {
  return (
    <>
      <Space fill wrap fillRatio={48} style="width: 100%">
          <Button>填充项 1</Button> <Button theme="primary">填充项 2</Button>
          <Button>填充项 3</Button> <Button>填充项 4</Button>
        </Space>
    </>
  )
}`,
};

export const compactCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, Input, Space, SpaceCompact } from 'yp-plus'
</script>

<template>
  <YpSpace direction="vertical" size="large">
    <YpSpaceCompact>
      <YpButton>取消</YpButton> <YpButton theme="primary">确定</YpButton>
    </YpSpaceCompact>
    <YpSpaceCompact>
      <YpInput placeholder="请输入" style="width: 160px" />
      <YpButton theme="primary">搜索</YpButton>
    </YpSpaceCompact>
    <YpSpaceCompact vertical>
      <YpButton>上</YpButton> <YpButton>中</YpButton> <YpButton>下</YpButton>
    </YpSpaceCompact>
  </YpSpace>
</template>`,
  vue2: `<script>
import { Button, Input, Space, SpaceCompact } from 'yp-ui'
</script>

<template>
  <yp-space direction="vertical" size="large">
    <yp-space-compact>
      <yp-button>取消</yp-button> <yp-button theme="primary">确定</yp-button>
    </yp-space-compact>
    <yp-space-compact>
      <yp-input placeholder="请输入" style="width: 160px" />
      <yp-button theme="primary">搜索</yp-button>
    </yp-space-compact>
    <yp-space-compact vertical>
      <yp-button>上</yp-button> <yp-button>中</yp-button> <yp-button>下</yp-button>
    </yp-space-compact>
  </yp-space>
</template>`,
  react: `import { Button, Input, Space, SpaceCompact } from 'yp-react'

export function Demo() {
  return (
    <>
      <Space direction="vertical" size="large">
          <SpaceCompact>
            <Button>取消</Button> <Button theme="primary">确定</Button>
          </SpaceCompact>
          <SpaceCompact>
            <Input placeholder="请输入" style={{ width: 160 }} />
            <Button theme="primary">搜索</Button>
          </SpaceCompact>
          <SpaceCompact vertical>
            <Button>上</Button> <Button>中</Button> <Button>下</Button>
          </SpaceCompact>
        </Space>
    </>
  )
}`,
};
