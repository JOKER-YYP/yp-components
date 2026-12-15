import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, Flex, YpButton, YpFlex } from 'yp-plus'
</script>

<template>
  <YpFlex gap="md">
    <YpButton theme="primary">主按钮</YpButton> <YpButton>次按钮</YpButton>
    <YpButton variant="outline">描边</YpButton>
  </YpFlex>
</template>`,
  vue2: `<script>
import { Button, Flex, YpButton, YpFlex } from 'yp-ui'
</script>

<template>
  <yp-flex gap="md">
    <yp-button theme="primary">主按钮</yp-button> <yp-button>次按钮</yp-button>
    <yp-button variant="outline">描边</yp-button>
  </yp-flex>
</template>`,
  react: `import { Button, Flex, YpButton, YpFlex } from 'yp-react'

export function Demo() {
  return (
    <>
      <Flex gap="md">
          <Button theme="primary">主按钮</Button> <Button>次按钮</Button>
          <Button variant="outline">描边</Button>
        </Flex>
    </>
  )
}`,
};

export const verticalCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, Flex, Tag, YpButton, YpFlex, YpTag } from 'yp-plus'
</script>

<template>
  <div class="demo-col">
    <YpFlex vertical gap="sm">
      <YpButton theme="primary" block>vertical</YpButton>
      <YpButton block>次按钮</YpButton>
      <YpButton variant="outline" block>描边</YpButton>
    </YpFlex>
    <YpFlex orientation="vertical" :gap="12">
      <YpTag>orientation</YpTag> <YpTag theme="primary">vertical</YpTag>
      <YpTag>别名</YpTag>
    </YpFlex>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  gap: 32px;
  align-items: flex-start;
}
.demo-col > .yp-flex {
  min-width: 160px;
}
</style>`,
  vue2: `<script>
import { Button, Flex, Tag, YpButton, YpFlex, YpTag } from 'yp-ui'
</script>

<template>
  <div class="demo-col">
    <yp-flex vertical gap="sm">
      <yp-button theme="primary" block>vertical</yp-button>
      <yp-button block>次按钮</yp-button>
      <yp-button variant="outline" block>描边</yp-button>
    </yp-flex>
    <yp-flex orientation="vertical" :gap="12">
      <yp-tag>orientation</yp-tag> <yp-tag theme="primary">vertical</yp-tag>
      <yp-tag>别名</yp-tag>
    </yp-flex>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  gap: 32px;
  align-items: flex-start;
}
.demo-col > .yp-flex {
  min-width: 160px;
}
</style>`,
  react: `import { Button, Flex, Tag, YpButton, YpFlex, YpTag } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-col">
          <Flex vertical gap="sm">
            <Button theme="primary" block>vertical</Button>
            <Button block>次按钮</Button>
            <Button variant="outline" block>描边</Button>
          </Flex>
          <Flex orientation="vertical" gap={12}>
            <Tag>orientation</Tag> <Tag theme="primary">vertical</Tag>
            <Tag>别名</Tag>
          </Flex>
        </div>
    </>
  )
}`,
};

export const alignCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, Flex, YpButton, YpFlex } from 'yp-plus'
</script>

<template>
  <div class="demo-col">
    <YpFlex justify="space-between" align="center" gap="md" class="box">
      <YpButton theme="primary">Primary</YpButton> <YpButton>Default</YpButton>
      <YpButton size="sm">Small</YpButton>
    </YpFlex>
    <YpFlex justify="center" align="flex-end" gap="md" class="box">
      <YpButton theme="primary">Primary</YpButton> <YpButton>Default</YpButton>
      <YpButton size="lg">Large</YpButton>
    </YpFlex>
    <YpFlex justify="between" align="baseline" gap="md" class="box">
      <YpButton theme="primary">短名 between</YpButton>
      <span class="muted">baseline</span> <YpButton size="sm">Small</YpButton>
    </YpFlex>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.box {
  width: 100%;
  padding: 12px;
  background: var(--yp-color-fill-secondary, #f5f5f5);
  border-radius: 6px;
  min-height: 64px;
}
.muted {
  color: var(--yp-color-text-secondary, #666);
  font-size: 12px;
}
</style>`,
  vue2: `<script>
import { Button, Flex, YpButton, YpFlex } from 'yp-ui'
</script>

<template>
  <div class="demo-col">
    <yp-flex justify="space-between" align="center" gap="md" class="box">
      <yp-button theme="primary">Primary</yp-button> <yp-button>Default</yp-button>
      <yp-button size="sm">Small</yp-button>
    </yp-flex>
    <yp-flex justify="center" align="flex-end" gap="md" class="box">
      <yp-button theme="primary">Primary</yp-button> <yp-button>Default</yp-button>
      <yp-button size="lg">Large</yp-button>
    </yp-flex>
    <yp-flex justify="between" align="baseline" gap="md" class="box">
      <yp-button theme="primary">短名 between</yp-button>
      <span class="muted">baseline</span> <yp-button size="sm">Small</yp-button>
    </yp-flex>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.box {
  width: 100%;
  padding: 12px;
  background: var(--yp-color-fill-secondary, #f5f5f5);
  border-radius: 6px;
  min-height: 64px;
}
.muted {
  color: var(--yp-color-text-secondary, #666);
  font-size: 12px;
}
</style>`,
  react: `import { Button, Flex, YpButton, YpFlex } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-col">
          <Flex justify="space-between" align="center" gap="md" className="box">
            <Button theme="primary">Primary</Button> <Button>Default</Button>
            <Button size="sm">Small</Button>
          </Flex>
          <Flex justify="center" align="flex-end" gap="md" className="box">
            <Button theme="primary">Primary</Button> <Button>Default</Button>
            <Button size="lg">Large</Button>
          </Flex>
          <Flex justify="between" align="baseline" gap="md" className="box">
            <Button theme="primary">短名 between</Button>
            <span className="muted">baseline</span> <Button size="sm">Small</Button>
          </Flex>
        </div>
    </>
  )
}`,
};

export const gapCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, Flex, YpButton, YpFlex } from 'yp-plus'
</script>

<template>
  <div class="demo-col">
    <YpFlex gap="small">
      <YpButton v-for="i in 3" :key="'s' + i" size="sm">small</YpButton>
    </YpFlex>
    <YpFlex gap="middle">
      <YpButton v-for="i in 3" :key="'m' + i">middle</YpButton>
    </YpFlex>
    <YpFlex gap="large">
      <YpButton v-for="i in 3" :key="'l' + i">large</YpButton>
    </YpFlex>
    <YpFlex :size="[24, 8]" wrap>
      <YpButton v-for="i in 6" :key="'a' + i">size [24,8]</YpButton>
    </YpFlex>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>`,
  vue2: `<script>
import { Button, Flex, YpButton, YpFlex } from 'yp-ui'
</script>

<template>
  <div class="demo-col">
    <yp-flex gap="small">
      <yp-button v-for="i in 3" :key="'s' + i" size="sm">small</yp-button>
    </yp-flex>
    <yp-flex gap="middle">
      <yp-button v-for="i in 3" :key="'m' + i">middle</yp-button>
    </yp-flex>
    <yp-flex gap="large">
      <yp-button v-for="i in 3" :key="'l' + i">large</yp-button>
    </yp-flex>
    <yp-flex :size="[24, 8]" wrap>
      <yp-button v-for="i in 6" :key="'a' + i">size [24,8]</yp-button>
    </yp-flex>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>`,
  react: `import { Button, Flex, YpButton, YpFlex } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-col">
          <Flex gap="small">
            <Button vFor="i in 3" key={'s' + i} size="sm">small</Button>
          </Flex>
          <Flex gap="middle">
            <Button vFor="i in 3" key={'m' + i}>middle</Button>
          </Flex>
          <Flex gap="large">
            <Button vFor="i in 3" key={'l' + i}>large</Button>
          </Flex>
          <Flex size={[24, 8]} wrap>
            <Button vFor="i in 6" key={'a' + i}>size [24,8]</Button>
          </Flex>
        </div>
    </>
  )
}`,
};

export const wrapCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, Flex, YpButton, YpFlex } from 'yp-plus'
</script>

<template>
  <YpFlex wrap gap="small" style="width: 280px">
    <YpButton v-for="i in 8" :key="i" size="sm">Button {{ i }}</YpButton>
  </YpFlex>
</template>`,
  vue2: `<script>
import { Button, Flex, YpButton, YpFlex } from 'yp-ui'
</script>

<template>
  <yp-flex wrap gap="small" style="width: 280px">
    <yp-button v-for="i in 8" :key="i" size="sm">Button {{ i }}</yp-button>
  </yp-flex>
</template>`,
  react: `import { Button, Flex, YpButton, YpFlex } from 'yp-react'

export function Demo() {
  return (
    <>
      <Flex wrap gap="small" style={{ width: 280 }}>
          <Button vFor="i in 8" key={i} size="sm">Button {{ i }}</Button>
        </Flex>
    </>
  )
}`,
};

export const inlineCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, Flex, YpButton, YpFlex } from 'yp-plus'
</script>

<template>
  <div>
    文本前
    <YpFlex inline gap="sm" align="center">
      <YpButton size="sm" theme="primary">A</YpButton>
      <YpButton size="sm">B</YpButton>
    </YpFlex>
    文本后
  </div>
</template>`,
  vue2: `<script>
import { Button, Flex, YpButton, YpFlex } from 'yp-ui'
</script>

<template>
  <div>
    文本前
    <yp-flex inline gap="sm" align="center">
      <yp-button size="sm" theme="primary">A</yp-button>
      <yp-button size="sm">B</yp-button>
    </yp-flex>
    文本后
  </div>
</template>`,
  react: `import { Button, Flex, YpButton, YpFlex } from 'yp-react'

export function Demo() {
  return (
    <>
      <div>
          文本前
          <Flex inline gap="sm" align="center">
            <Button size="sm" theme="primary">A</Button>
            <Button size="sm">B</Button>
          </Flex>
          文本后
        </div>
    </>
  )
}`,
};

export const reverseCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, Flex, YpButton, YpFlex } from 'yp-plus'
</script>

<template>
  <div class="demo-col">
    <YpFlex reverse gap="md">
      <YpButton theme="primary">1</YpButton> <YpButton>2</YpButton>
      <YpButton variant="outline">3</YpButton>
    </YpFlex>
    <YpFlex vertical reverse gap="sm">
      <YpButton theme="primary">上→下变为倒序</YpButton> <YpButton>2</YpButton>
      <YpButton>3</YpButton>
    </YpFlex>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
  align-items: flex-start;
}
</style>`,
  vue2: `<script>
import { Button, Flex, YpButton, YpFlex } from 'yp-ui'
</script>

<template>
  <div class="demo-col">
    <yp-flex reverse gap="md">
      <yp-button theme="primary">1</yp-button> <yp-button>2</yp-button>
      <yp-button variant="outline">3</yp-button>
    </yp-flex>
    <yp-flex vertical reverse gap="sm">
      <yp-button theme="primary">上→下变为倒序</yp-button> <yp-button>2</yp-button>
      <yp-button>3</yp-button>
    </yp-flex>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
  align-items: flex-start;
}
</style>`,
  react: `import { Button, Flex, YpButton, YpFlex } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-col">
          <Flex reverse gap="md">
            <Button theme="primary">1</Button> <Button>2</Button>
            <Button variant="outline">3</Button>
          </Flex>
          <Flex vertical reverse gap="sm">
            <Button theme="primary">上→下变为倒序</Button> <Button>2</Button>
            <Button>3</Button>
          </Flex>
        </div>
    </>
  )
}`,
};

export const componentCodes: DemoCodes = {
  vue3: `<script setup>
import { Flex, Tag, YpFlex, YpTag } from 'yp-plus'
</script>

<template>
  <YpFlex component="section" gap="md" justify="center" class="panel">
    <YpTag>component="section"</YpTag>
    <YpTag theme="primary">自定义根节点</YpTag>
  </YpFlex>
</template>

<style scoped>
.panel {
  padding: 16px;
  background: var(--yp-color-fill-secondary, #f5f5f5);
  border-radius: 8px;
}
</style>`,
  vue2: `<script>
import { Flex, Tag, YpFlex, YpTag } from 'yp-ui'
</script>

<template>
  <yp-flex component="section" gap="md" justify="center" class="panel">
    <yp-tag>component="section"</yp-tag>
    <yp-tag theme="primary">自定义根节点</yp-tag>
  </yp-flex>
</template>

<style scoped>
.panel {
  padding: 16px;
  background: var(--yp-color-fill-secondary, #f5f5f5);
  border-radius: 8px;
}
</style>`,
  react: `import { Flex, Tag, YpFlex, YpTag } from 'yp-react'

export function Demo() {
  return (
    <>
      <Flex component="section" gap="md" justify="center" className="panel">
          <Tag>component="section"</Tag>
          <Tag theme="primary">自定义根节点</Tag>
        </Flex>
    </>
  )
}`,
};
