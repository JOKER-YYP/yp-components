import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { PageHeader } from 'yp-plus'

function onBack() {}
</script>

<template>
  <YpPageHeader
    class="demo-ph"
    title="页面标题"
    subtitle="这是一段副标题说明"
    back
    @back="onBack"
  />
</template>

<style scoped>
.demo-ph {
  border: 1px solid var(--yp-color-border, #f0f0f0);
  border-radius: 6px;
}
</style>`,
  vue2: `<script>
import { PageHeader } from 'yp-ui'

function onBack() {}
</script>

<template>
  <yp-page-header
    class="demo-ph"
    title="页面标题"
    subtitle="这是一段副标题说明"
    back
    @back="onBack"
  />
</template>

<style scoped>
.demo-ph {
  border: 1px solid var(--yp-color-border, #f0f0f0);
  border-radius: 6px;
}
</style>`,
  react: `import { PageHeader } from 'yp-react'

export function Demo() {
  function onBack() {}
  return (
    <>
      <PageHeader
          className="demo-ph"
          title="页面标题"
          subtitle="这是一段副标题说明"
          back
          onBack={onBack} />
    </>
  )
}`,
};

export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, PageHeader } from 'yp-plus'

function onBack() {}
</script>

<template>
  <YpPageHeader
    class="demo-ph"
    title="订单详情"
    sub-title="No. 123456"
    back
    @back="onBack"
  >
    <template #extra>
      <YpButton size="small">操作</YpButton>
      <YpButton size="small" type="primary">主要操作</YpButton>
    </template>
  </YpPageHeader>
</template>

<style scoped>
.demo-ph {
  border: 1px solid var(--yp-color-border, #f0f0f0);
  border-radius: 6px;
}
</style>`,
  vue2: `<script>
import { Button, PageHeader } from 'yp-ui'

function onBack() {}
</script>

<template>
  <yp-page-header
    class="demo-ph"
    title="订单详情"
    sub-title="No. 123456"
    back
    @back="onBack"
  >
    <template #extra>
      <yp-button size="small">操作</yp-button>
      <yp-button size="small" type="primary">主要操作</yp-button>
    </template>
  </yp-page-header>
</template>

<style scoped>
.demo-ph {
  border: 1px solid var(--yp-color-border, #f0f0f0);
  border-radius: 6px;
}
</style>`,
  react: `import { Button, PageHeader } from 'yp-react'

export function Demo() {
  function onBack() {}
  return (
    <>
      <PageHeader
          className="demo-ph"
          title="订单详情"
          subTitle="No. 123456"
          back
          onBack={onBack}
        >
          <>
            <Button size="small">操作</Button>
            <Button size="small" type="primary">主要操作</Button>
          </>
        </PageHeader>
    </>
  )
}`,
};

export const breadcrumbCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, PageHeader } from 'yp-plus'

function onBack() {}
</script>

<template>
  <YpPageHeader
    class="demo-ph"
    title="详情页"
    content="当前页面"
    back
    @back="onBack"
  >
    <template #breadcrumb>
      <nav class="crumbs" aria-label="breadcrumb">
        <span>首页</span> <span class="sep">/</span> <span>列表</span>
        <span class="sep">/</span> <span class="current">详情</span>
      </nav>
    </template>
    <template #extra> <YpButton size="small">更多</YpButton> </template>
  </YpPageHeader>
</template>

<style scoped>
.demo-ph {
  border: 1px solid var(--yp-color-border, #f0f0f0);
  border-radius: 6px;
}
.crumbs {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: var(--yp-color-text-secondary, #666);
}
.sep {
  opacity: 0.55;
}
.current {
  color: var(--yp-color-text, rgba(0, 0, 0, 0.88));
}
</style>`,
  vue2: `<script>
import { Button, PageHeader } from 'yp-ui'

function onBack() {}
</script>

<template>
  <yp-page-header
    class="demo-ph"
    title="详情页"
    content="当前页面"
    back
    @back="onBack"
  >
    <template #breadcrumb>
      <nav class="crumbs" aria-label="breadcrumb">
        <span>首页</span> <span class="sep">/</span> <span>列表</span>
        <span class="sep">/</span> <span class="current">详情</span>
      </nav>
    </template>
    <template #extra> <yp-button size="small">更多</yp-button> </template>
  </yp-page-header>
</template>

<style scoped>
.demo-ph {
  border: 1px solid var(--yp-color-border, #f0f0f0);
  border-radius: 6px;
}
.crumbs {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: var(--yp-color-text-secondary, #666);
}
.sep {
  opacity: 0.55;
}
.current {
  color: var(--yp-color-text, rgba(0, 0, 0, 0.88));
}
</style>`,
  react: `import { Button, PageHeader } from 'yp-react'

export function Demo() {
  function onBack() {}
  return (
    <>
      <PageHeader
          className="demo-ph"
          title="详情页"
          content="当前页面"
          back
          onBack={onBack}
        >
          <>
            <nav className="crumbs" aria-label="breadcrumb">
              <span>首页</span> <span className="sep">/</span> <span>列表</span>
              <span className="sep">/</span> <span className="current">详情</span>
            </nav>
          </>
          <> <Button size="small">更多</Button> </>
        </PageHeader>
    </>
  )
}`,
};

export const contentCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, PageHeader } from 'yp-plus'

function onBack() {}
</script>

<template>
  <YpPageHeader
    class="demo-ph"
    title="项目概览"
    subtitle="更新于今天"
    back
    @back="onBack"
  >
    <template #extra>
      <YpButton size="small" type="primary">编辑</YpButton>
    </template>
    <div class="demo-ph__body">
      <p>这里可以放置页面级摘要、统计或说明内容。</p>
      <p>对应 默认内容区，以及 的 default 插槽。</p>
    </div>
    <template #footer>
      <div class="demo-ph__footer">页脚区域（如 Tabs）</div>
    </template>
  </YpPageHeader>
</template>

<style scoped>
.demo-ph {
  border: 1px solid var(--yp-color-border, #f0f0f0);
  border-radius: 6px;
}
.demo-ph__body {
  color: var(--yp-color-text-secondary, #666);
}
.demo-ph__body p {
  margin: 0 0 8px;
}
.demo-ph__footer {
  padding-top: 8px;
  border-top: 1px solid var(--yp-color-border, #f0f0f0);
  color: var(--yp-color-text-secondary, #666);
  font-size: 13px;
}
</style>`,
  vue2: `<script>
import { Button, PageHeader } from 'yp-ui'

function onBack() {}
</script>

<template>
  <yp-page-header
    class="demo-ph"
    title="项目概览"
    subtitle="更新于今天"
    back
    @back="onBack"
  >
    <template #extra>
      <yp-button size="small" type="primary">编辑</yp-button>
    </template>
    <div class="demo-ph__body">
      <p>这里可以放置页面级摘要、统计或说明内容。</p>
      <p>对应 默认内容区，以及 的 default 插槽。</p>
    </div>
    <template #footer>
      <div class="demo-ph__footer">页脚区域（如 Tabs）</div>
    </template>
  </yp-page-header>
</template>

<style scoped>
.demo-ph {
  border: 1px solid var(--yp-color-border, #f0f0f0);
  border-radius: 6px;
}
.demo-ph__body {
  color: var(--yp-color-text-secondary, #666);
}
.demo-ph__body p {
  margin: 0 0 8px;
}
.demo-ph__footer {
  padding-top: 8px;
  border-top: 1px solid var(--yp-color-border, #f0f0f0);
  color: var(--yp-color-text-secondary, #666);
  font-size: 13px;
}
</style>`,
  react: `import { Button, PageHeader } from 'yp-react'

export function Demo() {
  function onBack() {}
  return (
    <>
      <PageHeader
          className="demo-ph"
          title="项目概览"
          subtitle="更新于今天"
          back
          onBack={onBack}
        >
          <>
            <Button size="small" type="primary">编辑</Button>
          </>
          <div className="demo-ph__body">
            <p>这里可以放置页面级摘要、统计或说明内容。</p>
            <p>对应 默认内容区，以及 的 default 插槽。</p>
          </div>
          <>
            <div className="demo-ph__footer">页脚区域（如 Tabs）</div>
          </>
        </PageHeader>
    </>
  )
}`,
};
