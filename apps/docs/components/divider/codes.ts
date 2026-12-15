import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { Divider } from 'yp-plus'
</script>

<template>
  <div class="divider-demo">
    <p>分割线用于区隔不同内容区块，帮助理解页面层次。</p>
    <YpDivider />
    <p>默认为水平实线分割线。</p>
  </div>
</template>

<style scoped>
.divider-demo p {
  margin: 0;
  color: var(--yp-color-text-secondary);
  line-height: 1.7;
}
</style>`,
  vue2: `<script>
import { Divider } from 'yp-ui'
</script>

<template>
  <div class="divider-demo">
    <p>分割线用于区隔不同内容区块，帮助理解页面层次。</p>
    <yp-divider />
    <p>默认为水平实线分割线。</p>
  </div>
</template>

<style scoped>
.divider-demo p {
  margin: 0;
  color: var(--yp-color-text-secondary);
  line-height: 1.7;
}
</style>`,
  react: `import { Divider } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="divider-demo">
          <p>分割线用于区隔不同内容区块，帮助理解页面层次。</p>
          <Divider />
          <p>默认为水平实线分割线。</p>
        </div>
    </>
  )
}`,
};

export const textCodes: DemoCodes = {
  vue3: `<script setup>
import { Divider } from 'yp-plus'
</script>

<template>
  <div class="divider-demo">
    <p>带文字的分割线可对分隔内容做补充说明。</p>
    <YpDivider content-position="left">左侧文字</YpDivider>
    <p>也可以用 title-placement / align 等别名。</p>
    <YpDivider>居中文字</YpDivider>
    <p>继续阅读下文内容。</p>
    <YpDivider title-placement="right">右侧文字</YpDivider>
    <p>Ant plain 可让文字更接近正文弱样式。</p>
    <YpDivider plain>正文样式</YpDivider>
  </div>
</template>

<style scoped>
.divider-demo p {
  margin: 0;
  color: var(--yp-color-text-secondary);
  line-height: 1.7;
}
</style>`,
  vue2: `<script>
import { Divider } from 'yp-ui'
</script>

<template>
  <div class="divider-demo">
    <p>带文字的分割线可对分隔内容做补充说明。</p>
    <yp-divider content-position="left">左侧文字</yp-divider>
    <p>也可以用 title-placement / align 等别名。</p>
    <yp-divider>居中文字</yp-divider>
    <p>继续阅读下文内容。</p>
    <yp-divider title-placement="right">右侧文字</yp-divider>
    <p>Ant plain 可让文字更接近正文弱样式。</p>
    <yp-divider plain>正文样式</yp-divider>
  </div>
</template>

<style scoped>
.divider-demo p {
  margin: 0;
  color: var(--yp-color-text-secondary);
  line-height: 1.7;
}
</style>`,
  react: `import { Divider } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="divider-demo">
          <p>带文字的分割线可对分隔内容做补充说明。</p>
          <Divider contentPosition="left">左侧文字</Divider>
          <p>也可以用 title-placement / align 等别名。</p>
          <Divider>居中文字</Divider>
          <p>继续阅读下文内容。</p>
          <Divider titlePlacement="right">右侧文字</Divider>
          <p>Ant plain 可让文字更接近正文弱样式。</p>
          <Divider plain>正文样式</Divider>
        </div>
    </>
  )
}`,
};

export const variantCodes: DemoCodes = {
  vue3: `<script setup>
import { Divider } from 'yp-plus'
</script>

<template>
  <div class="divider-demo">
    <p>实线 solid（默认）</p>
    <YpDivider />
    <p>虚线 dashed（可用 dashed 或 border-style / variant）</p>
    <YpDivider dashed />
    <p>点线 dotted</p>
    <YpDivider border-style="dotted" />
    <p>双线 double</p>
    <YpDivider border-style="double" />
  </div>
</template>

<style scoped>
.divider-demo p {
  margin: 0;
  color: var(--yp-color-text-secondary);
  line-height: 1.7;
}
</style>`,
  vue2: `<script>
import { Divider } from 'yp-ui'
</script>

<template>
  <div class="divider-demo">
    <p>实线 solid（默认）</p>
    <yp-divider />
    <p>虚线 dashed（可用 dashed 或 border-style / variant）</p>
    <yp-divider dashed />
    <p>点线 dotted</p>
    <yp-divider border-style="dotted" />
    <p>双线 double</p>
    <yp-divider border-style="double" />
  </div>
</template>

<style scoped>
.divider-demo p {
  margin: 0;
  color: var(--yp-color-text-secondary);
  line-height: 1.7;
}
</style>`,
  react: `import { Divider } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="divider-demo">
          <p>实线 solid（默认）</p>
          <Divider />
          <p>虚线 dashed（可用 dashed 或 border-style / variant）</p>
          <Divider dashed />
          <p>点线 dotted</p>
          <Divider borderStyle="dotted" />
          <p>双线 double</p>
          <Divider borderStyle="double" />
        </div>
    </>
  )
}`,
};

export const verticalCodes: DemoCodes = {
  vue3: `<script setup>
import { Divider } from 'yp-plus'
</script>

<template>
  <div class="demo-row">
    <span>首页</span> <YpDivider direction="vertical" /> <span>文档</span>
    <YpDivider vertical /> <span>组件</span>
    <YpDivider layout="vertical" dashed /> <span>资源</span>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  color: var(--yp-color-text);
}
</style>`,
  vue2: `<script>
import { Divider } from 'yp-ui'
</script>

<template>
  <div class="demo-row">
    <span>首页</span> <yp-divider direction="vertical" /> <span>文档</span>
    <yp-divider vertical /> <span>组件</span>
    <yp-divider layout="vertical" dashed /> <span>资源</span>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  color: var(--yp-color-text);
}
</style>`,
  react: `import { Divider } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-row">
          <span>首页</span> <Divider direction="vertical" /> <span>文档</span>
          <Divider vertical /> <span>组件</span>
          <Divider layout="vertical" dashed /> <span>资源</span>
        </div>
    </>
  )
}`,
};

export const sizeCodes: DemoCodes = {
  vue3: `<script setup>
import { Divider } from 'yp-plus'
</script>

<template>
  <div class="divider-demo">
    <p>small</p>
    <YpDivider size="small" />
    <p>medium</p>
    <YpDivider size="medium" />
    <p>large</p>
    <YpDivider size="large" />
    <p>自定义 orientationMargin（左侧标题贴近端点）</p>
    <YpDivider content-position="left" :orientation-margin="0"
      >贴近左侧</YpDivider
    >
    <YpDivider content-position="left" orientation-margin="48px"
      >距左 48px</YpDivider
    >
  </div>
</template>

<style scoped>
.divider-demo p {
  margin: 0;
  color: var(--yp-color-text-secondary);
  line-height: 1.7;
}
</style>`,
  vue2: `<script>
import { Divider } from 'yp-ui'
</script>

<template>
  <div class="divider-demo">
    <p>small</p>
    <yp-divider size="small" />
    <p>medium</p>
    <yp-divider size="medium" />
    <p>large</p>
    <yp-divider size="large" />
    <p>自定义 orientationMargin（左侧标题贴近端点）</p>
    <yp-divider content-position="left" :orientation-margin="0"
      >贴近左侧</yp-divider
    >
    <yp-divider content-position="left" orientation-margin="48px"
      >距左 48px</yp-divider
    >
  </div>
</template>

<style scoped>
.divider-demo p {
  margin: 0;
  color: var(--yp-color-text-secondary);
  line-height: 1.7;
}
</style>`,
  react: `import { Divider } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="divider-demo">
          <p>small</p>
          <Divider size="small" />
          <p>medium</p>
          <Divider size="medium" />
          <p>large</p>
          <Divider size="large" />
          <p>自定义 orientationMargin（左侧标题贴近端点）</p>
          <Divider contentPosition="left" orientationMargin={0}
            >贴近左侧</Divider
          >
          <Divider contentPosition="left" orientationMargin="48px"
            >距左 48px</Divider
          >
        </div>
    </>
  )
}`,
};
