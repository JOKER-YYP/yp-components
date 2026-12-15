import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Anchor } from 'yp-plus'

const box = ref(null)
function getContainer() { return box.value
}
const items = [ { key: 'a1', href: '#anchor-basic-1', title: '产品概述' }, { key: 'a2', href: '#anchor-basic-2', title: '快速开始' }, { key: 'a3', href: '#anchor-basic-3', title: '进阶配置' }, { key: 'a4', href: '#anchor-basic-4', title: '常见问题' },
]
</script>

<template>
  <div class="demo-anchor">
    <YpAnchor
      class="demo-anchor__nav"
      :items="items"
      :container="getContainer"
      :target-offset="8"
      :bounds="10"
    />
    <div ref="box" class="demo-anchor__scroll">
      <section id="anchor-basic-1" class="block">
        产品概述：用于跳转到页面指定区域。
      </section>
      <section id="anchor-basic-2" class="block">
        快速开始：配置 items 即可生成目录。
      </section>
      <section id="anchor-basic-3" class="block">
        进阶配置：支持滚动容器、偏移与墨条。
      </section>
      <section id="anchor-basic-4" class="block">
        常见问题：点击链接平滑滚动并高亮当前项。
      </section>
    </div>
  </div>
</template>

<style scoped>
.demo-anchor {
  display: flex;
  gap: 24px;
  align-items: flex-start;
}
.demo-anchor__nav {
  flex: 0 0 140px;
}
.demo-anchor__scroll {
  flex: 1;
  height: 260px;
  overflow: auto;
  overscroll-behavior: contain;
  border: 1px solid var(--yp-color-border, #d9d9d9);
  border-radius: 6px;
  background: var(--yp-color-fill-quaternary, #fafafa);
}
.block {
  min-height: 180px;
  padding: 16px;
  border-bottom: 1px dashed var(--yp-color-border, #e5e6eb);
  font-size: 14px;
  color: var(--yp-color-text-secondary, #666);
}
.block:last-child {
  border-bottom: 0;
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Anchor } from 'yp-ui'

const box = ref(null)
function getContainer() { return box.value
}
const items = [ { key: 'a1', href: '#anchor-basic-1', title: '产品概述' }, { key: 'a2', href: '#anchor-basic-2', title: '快速开始' }, { key: 'a3', href: '#anchor-basic-3', title: '进阶配置' }, { key: 'a4', href: '#anchor-basic-4', title: '常见问题' },
]
</script>

<template>
  <div class="demo-anchor">
    <yp-anchor
      class="demo-anchor__nav"
      :items="items"
      :container="getContainer"
      :target-offset="8"
      :bounds="10"
    />
    <div ref="box" class="demo-anchor__scroll">
      <section id="anchor-basic-1" class="block">
        产品概述：用于跳转到页面指定区域。
      </section>
      <section id="anchor-basic-2" class="block">
        快速开始：配置 items 即可生成目录。
      </section>
      <section id="anchor-basic-3" class="block">
        进阶配置：支持滚动容器、偏移与墨条。
      </section>
      <section id="anchor-basic-4" class="block">
        常见问题：点击链接平滑滚动并高亮当前项。
      </section>
    </div>
  </div>
</template>

<style scoped>
.demo-anchor {
  display: flex;
  gap: 24px;
  align-items: flex-start;
}
.demo-anchor__nav {
  flex: 0 0 140px;
}
.demo-anchor__scroll {
  flex: 1;
  height: 260px;
  overflow: auto;
  overscroll-behavior: contain;
  border: 1px solid var(--yp-color-border, #d9d9d9);
  border-radius: 6px;
  background: var(--yp-color-fill-quaternary, #fafafa);
}
.block {
  min-height: 180px;
  padding: 16px;
  border-bottom: 1px dashed var(--yp-color-border, #e5e6eb);
  font-size: 14px;
  color: var(--yp-color-text-secondary, #666);
}
.block:last-child {
  border-bottom: 0;
}
</style>`,
  react: `import { useState } from 'react'
import { Anchor } from 'yp-react'

export function Demo() {
  const [box, setBox] = useState(null)
function getContainer() { return box.value
  }
const items = [ { key: 'a1', href: '#anchor-basic-1', title: '产品概述' }, { key: 'a2', href: '#anchor-basic-2', title: '快速开始' }, { key: 'a3', href: '#anchor-basic-3', title: '进阶配置' }, { key: 'a4', href: '#anchor-basic-4', title: '常见问题' },
  ]
  return (
    <>
      <div className="demo-anchor">
          <Anchor
            className="demo-anchor__nav"
            items={items}
            container={getContainer}
            targetOffset={8}
            bounds={10} />
          <div ref="box" className="demo-anchor__scroll">
            <section id="anchor-basic-1" className="block">
              产品概述：用于跳转到页面指定区域。
            </section>
            <section id="anchor-basic-2" className="block">
              快速开始：配置 items 即可生成目录。
            </section>
            <section id="anchor-basic-3" className="block">
              进阶配置：支持滚动容器、偏移与墨条。
            </section>
            <section id="anchor-basic-4" className="block">
              常见问题：点击链接平滑滚动并高亮当前项。
            </section>
          </div>
        </div>
    </>
  )
}`,
};
export const nestedCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Anchor } from 'yp-plus'

const box = ref(null)
function getContainer() { return box.value
}
const items = [ { key: 'n1', href: '#anchor-n1', title: '一级 · 介绍' }, { key: 'n2', href: '#anchor-n2', title: '一级 · 指南', children: [ { key: 'n2-1', href: '#anchor-n2-1', title: '安装' }, { key: 'n2-2', href: '#anchor-n2-2', title: '主题' }, ], }, { key: 'n3', href: '#anchor-n3', title: '一级 · API' },
]
</script>

<template>
  <div class="demo-anchor">
    <YpAnchor
      class="demo-anchor__nav"
      :items="items"
      :container="getContainer"
      :target-offset="8"
      size="md"
    />
    <div ref="box" class="demo-anchor__scroll">
      <section id="anchor-n1" class="block">介绍</section>
      <section id="anchor-n2" class="block">指南</section>
      <section id="anchor-n2-1" class="block nested">安装步骤</section>
      <section id="anchor-n2-2" class="block nested">主题定制</section>
      <section id="anchor-n3" class="block">API 说明</section>
    </div>
  </div>
</template>

<style scoped>
.demo-anchor {
  display: flex;
  gap: 24px;
  align-items: flex-start;
}
.demo-anchor__nav {
  flex: 0 0 160px;
}
.demo-anchor__scroll {
  flex: 1;
  height: 240px;
  overflow: auto;
  overscroll-behavior: contain;
  border: 1px solid var(--yp-color-border, #d9d9d9);
  border-radius: 6px;
}
.block {
  min-height: 140px;
  padding: 16px;
  border-bottom: 1px dashed var(--yp-color-border, #e5e6eb);
  font-size: 14px;
  color: var(--yp-color-text-secondary, #666);
}
.block.nested {
  background: var(--yp-color-fill-quaternary, #fafafa);
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Anchor } from 'yp-ui'

const box = ref(null)
function getContainer() { return box.value
}
const items = [ { key: 'n1', href: '#anchor-n1', title: '一级 · 介绍' }, { key: 'n2', href: '#anchor-n2', title: '一级 · 指南', children: [ { key: 'n2-1', href: '#anchor-n2-1', title: '安装' }, { key: 'n2-2', href: '#anchor-n2-2', title: '主题' }, ], }, { key: 'n3', href: '#anchor-n3', title: '一级 · API' },
]
</script>

<template>
  <div class="demo-anchor">
    <yp-anchor
      class="demo-anchor__nav"
      :items="items"
      :container="getContainer"
      :target-offset="8"
      size="md"
    />
    <div ref="box" class="demo-anchor__scroll">
      <section id="anchor-n1" class="block">介绍</section>
      <section id="anchor-n2" class="block">指南</section>
      <section id="anchor-n2-1" class="block nested">安装步骤</section>
      <section id="anchor-n2-2" class="block nested">主题定制</section>
      <section id="anchor-n3" class="block">API 说明</section>
    </div>
  </div>
</template>

<style scoped>
.demo-anchor {
  display: flex;
  gap: 24px;
  align-items: flex-start;
}
.demo-anchor__nav {
  flex: 0 0 160px;
}
.demo-anchor__scroll {
  flex: 1;
  height: 240px;
  overflow: auto;
  overscroll-behavior: contain;
  border: 1px solid var(--yp-color-border, #d9d9d9);
  border-radius: 6px;
}
.block {
  min-height: 140px;
  padding: 16px;
  border-bottom: 1px dashed var(--yp-color-border, #e5e6eb);
  font-size: 14px;
  color: var(--yp-color-text-secondary, #666);
}
.block.nested {
  background: var(--yp-color-fill-quaternary, #fafafa);
}
</style>`,
  react: `import { useState } from 'react'
import { Anchor } from 'yp-react'

export function Demo() {
  const [box, setBox] = useState(null)
function getContainer() { return box.value
  }
const items = [ { key: 'n1', href: '#anchor-n1', title: '一级 · 介绍' }, { key: 'n2', href: '#anchor-n2', title: '一级 · 指南', children: [ { key: 'n2-1', href: '#anchor-n2-1', title: '安装' }, { key: 'n2-2', href: '#anchor-n2-2', title: '主题' }, ], }, { key: 'n3', href: '#anchor-n3', title: '一级 · API' },
  ]
  return (
    <>
      <div className="demo-anchor">
          <Anchor
            className="demo-anchor__nav"
            items={items}
            container={getContainer}
            targetOffset={8}
            size="md" />
          <div ref="box" className="demo-anchor__scroll">
            <section id="anchor-n1" className="block">介绍</section>
            <section id="anchor-n2" className="block">指南</section>
            <section id="anchor-n2-1" className="block nested">安装步骤</section>
            <section id="anchor-n2-2" className="block nested">主题定制</section>
            <section id="anchor-n3" className="block">API 说明</section>
          </div>
        </div>
    </>
  )
}`,
};
export const horizontalCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Anchor } from 'yp-plus'

const box = ref(null)
function getContainer() { return box.value
}
const items = [ { key: 'h1', href: '#anchor-h1', title: '概览' }, { key: 'h2', href: '#anchor-h2', title: '特性' }, { key: 'h3', href: '#anchor-h3', title: '案例' },
]
</script>

<template>
  <div class="demo-anchor-h">
    <YpAnchor
      direction="horizontal"
      type="underline"
      :items="items"
      :container="getContainer"
      :target-offset="8"
    />
    <div ref="box" class="scroll">
      <section id="anchor-h1" class="block">概览内容</section>
      <section id="anchor-h2" class="block">特性内容</section>
      <section id="anchor-h3" class="block">案例内容</section>
    </div>
  </div>
</template>

<style scoped>
.demo-anchor-h {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.scroll {
  height: 200px;
  overflow: auto;
  overscroll-behavior: contain;
  border: 1px solid var(--yp-color-border, #d9d9d9);
  border-radius: 6px;
}
.block {
  min-height: 160px;
  padding: 16px;
  border-bottom: 1px dashed var(--yp-color-border, #e5e6eb);
  font-size: 14px;
  color: var(--yp-color-text-secondary, #666);
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Anchor } from 'yp-ui'

const box = ref(null)
function getContainer() { return box.value
}
const items = [ { key: 'h1', href: '#anchor-h1', title: '概览' }, { key: 'h2', href: '#anchor-h2', title: '特性' }, { key: 'h3', href: '#anchor-h3', title: '案例' },
]
</script>

<template>
  <div class="demo-anchor-h">
    <yp-anchor
      direction="horizontal"
      type="underline"
      :items="items"
      :container="getContainer"
      :target-offset="8"
    />
    <div ref="box" class="scroll">
      <section id="anchor-h1" class="block">概览内容</section>
      <section id="anchor-h2" class="block">特性内容</section>
      <section id="anchor-h3" class="block">案例内容</section>
    </div>
  </div>
</template>

<style scoped>
.demo-anchor-h {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.scroll {
  height: 200px;
  overflow: auto;
  overscroll-behavior: contain;
  border: 1px solid var(--yp-color-border, #d9d9d9);
  border-radius: 6px;
}
.block {
  min-height: 160px;
  padding: 16px;
  border-bottom: 1px dashed var(--yp-color-border, #e5e6eb);
  font-size: 14px;
  color: var(--yp-color-text-secondary, #666);
}
</style>`,
  react: `import { useState } from 'react'
import { Anchor } from 'yp-react'

export function Demo() {
  const [box, setBox] = useState(null)
function getContainer() { return box.value
  }
const items = [ { key: 'h1', href: '#anchor-h1', title: '概览' }, { key: 'h2', href: '#anchor-h2', title: '特性' }, { key: 'h3', href: '#anchor-h3', title: '案例' },
  ]
  return (
    <>
      <div className="demo-anchor-h">
          <Anchor
            direction="horizontal"
            type="underline"
            items={items}
            container={getContainer}
            targetOffset={8} />
          <div ref="box" className="scroll">
            <section id="anchor-h1" className="block">概览内容</section>
            <section id="anchor-h2" className="block">特性内容</section>
            <section id="anchor-h3" className="block">案例内容</section>
          </div>
        </div>
    </>
  )
}`,
};
export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Anchor } from 'yp-plus'

const box = ref(null)
function getContainer() { return box.value
}
const items = [ { key: 'e1', href: '#anchor-e1', title: '模块 A' }, { key: 'e2', href: '#anchor-e2', title: '模块 B' }, { key: 'e3', href: '#anchor-e3', title: '模块 C' },
]
</script>

<template>
  <div class="demo-anchor-affix">
    <div ref="box" class="scroll">
      <YpAnchor
        affix
        :offset-top="8"
        type="block"
        show-background
        :items="items"
        :container="getContainer"
        :target-offset="12"
        class="side"
      />
      <div class="content">
        <section id="anchor-e1" class="block">模块 A（吸顶 + block）</section>
        <section id="anchor-e2" class="block">模块 B</section>
        <section id="anchor-e3" class="block">模块 C</section>
      </div>
    </div>
  </div>
</template>

<style scoped>
.scroll {
  position: relative;
  height: 260px;
  overflow: auto;
  overscroll-behavior: contain;
  border: 1px solid var(--yp-color-border, #d9d9d9);
  border-radius: 6px;
  padding: 12px;
}
.side {
  float: right;
  width: 120px;
  margin: 0 0 12px 16px;
}
.content {
  overflow: hidden;
}
.block {
  min-height: 180px;
  margin-bottom: 12px;
  padding: 16px;
  background: var(--yp-color-fill-quaternary, #fafafa);
  border-radius: 6px;
  font-size: 14px;
  color: var(--yp-color-text-secondary, #666);
}
</style>`,
  vue2: `<script>
import { ref } from 'vue'
import { Anchor } from 'yp-ui'

const box = ref(null)
function getContainer() { return box.value
}
const items = [ { key: 'e1', href: '#anchor-e1', title: '模块 A' }, { key: 'e2', href: '#anchor-e2', title: '模块 B' }, { key: 'e3', href: '#anchor-e3', title: '模块 C' },
]
</script>

<template>
  <div class="demo-anchor-affix">
    <div ref="box" class="scroll">
      <yp-anchor
        affix
        :offset-top="8"
        type="block"
        show-background
        :items="items"
        :container="getContainer"
        :target-offset="12"
        class="side"
      />
      <div class="content">
        <section id="anchor-e1" class="block">模块 A（吸顶 + block）</section>
        <section id="anchor-e2" class="block">模块 B</section>
        <section id="anchor-e3" class="block">模块 C</section>
      </div>
    </div>
  </div>
</template>

<style scoped>
.scroll {
  position: relative;
  height: 260px;
  overflow: auto;
  overscroll-behavior: contain;
  border: 1px solid var(--yp-color-border, #d9d9d9);
  border-radius: 6px;
  padding: 12px;
}
.side {
  float: right;
  width: 120px;
  margin: 0 0 12px 16px;
}
.content {
  overflow: hidden;
}
.block {
  min-height: 180px;
  margin-bottom: 12px;
  padding: 16px;
  background: var(--yp-color-fill-quaternary, #fafafa);
  border-radius: 6px;
  font-size: 14px;
  color: var(--yp-color-text-secondary, #666);
}
</style>`,
  react: `import { useState } from 'react'
import { Anchor } from 'yp-react'

export function Demo() {
  const [box, setBox] = useState(null)
function getContainer() { return box.value
  }
const items = [ { key: 'e1', href: '#anchor-e1', title: '模块 A' }, { key: 'e2', href: '#anchor-e2', title: '模块 B' }, { key: 'e3', href: '#anchor-e3', title: '模块 C' },
  ]
  return (
    <>
      <div className="demo-anchor-affix">
          <div ref="box" className="scroll">
            <Anchor
              affix
              offsetTop={8}
              type="block"
              show-background
              items={items}
              container={getContainer}
              targetOffset={12}
              className="side" />
            <div className="content">
              <section id="anchor-e1" className="block">模块 A（吸顶 + block）</section>
              <section id="anchor-e2" className="block">模块 B</section>
              <section id="anchor-e3" className="block">模块 C</section>
            </div>
          </div>
        </div>
    </>
  )
}`,
};
