export type DemoCodes = Partial<Record<"vue3" | "vue2" | "react", string>>;

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { Button } from 'yp-plus'
</script>

<template>
  <div class="demo-row">
    <YpButton theme= "default"
variant="base">填充按钮</YpButton>
    <YpButton theme= "default"
variant="outline">描边按钮</YpButton>
    <YpButton theme= "default"
variant="dashed">虚框按钮</YpButton>
    <YpButton theme= "default"
variant="text">文字按钮</YpButton>
  </div>
</template>`,
  vue2: `<script>
import { Button } from 'yp-ui'
</script>

<template>
  <div class="demo-row">
    <yp-button theme= "default"
variant="base">填充按钮</yp-button>
    <yp-button theme= "default"
variant="outline">描边按钮</yp-button>
    <yp-button theme= "default"
variant="dashed">虚框按钮</yp-button>
    <yp-button theme= "default"
variant="text">文字按钮</yp-button>
  </div>
</template>`,
  react: `import { Button } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-row">
          <Button theme= "default"
variant="base">填充按钮</Button>
          <Button theme= "default"
variant="outline">描边按钮</Button>
          <Button theme= "default"
variant="dashed">虚框按钮</Button>
          <Button theme= "default"
variant="text">文字按钮</Button>
        </div>
    </>
  )
}`,
};
export const plainCodes: DemoCodes = {
  vue3: `<script setup>
import { Button } from 'yp-plus'
</script>

<template>
  <div class="demo-col">
    <div class="demo-row">
      <YpButton plain>Default</YpButton>
      <YpButton theme="primary" plain>Primary</YpButton>
      <YpButton theme="success" plain>Success</YpButton>
      <YpButton theme="info" plain>Info</YpButton>
      <YpButton theme="warning" plain>Warning</YpButton>
      <YpButton theme="danger" plain>Danger</YpButton>
    </div>
  </div>
</template>`,
  vue2: `<script>
import { Button } from 'yp-ui'
</script>

<template>
  <div class="demo-col">
    <div class="demo-row">
      <yp-button plain>Default</yp-button>
      <yp-button theme="primary" plain>Primary</yp-button>
      <yp-button theme="success" plain>Success</yp-button>
      <yp-button theme="info" plain>Info</yp-button>
      <yp-button theme="warning" plain>Warning</yp-button>
      <yp-button theme="danger" plain>Danger</yp-button>
    </div>
  </div>
</template>`,
  react: `import { Button } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-col">
          <div className="demo-row">
            <Button plain>Default</Button>
            <Button theme="primary" plain>Primary</Button>
            <Button theme="success" plain>Success</Button>
            <Button theme="info" plain>Info</Button>
            <Button theme="warning" plain>Warning</Button>
            <Button theme="danger" plain>Danger</Button>
          </div>
        </div>
    </>
  )
}`,
};
export const linkCodes: DemoCodes = {
  vue3: `<script setup>
import { Button } from 'yp-plus'
</script>

<template>
  <div class="demo-col">
    <div class="demo-row">
      <YpButton link>Default</YpButton>
      <YpButton theme="primary" link>Primary</YpButton>
      <YpButton theme="success" link>Success</YpButton>
      <YpButton theme="info" link>Info</YpButton>
      <YpButton theme="warning" link>Warning</YpButton>
      <YpButton theme="danger" link>Danger</YpButton>
    </div>
    <div class="demo-row">
      <YpButton text>文字按钮</YpButton>
      <YpButton theme="primary" text>Primary</YpButton>
      <YpButton theme="primary" text bg>常显背景</YpButton>
      <YpButton quaternary>Quaternary</YpButton>
      <YpButton secondary>Secondary</YpButton>
      <YpButton strong>Strong</YpButton>
    </div>
  </div>
</template>`,
  vue2: `<script>
import { Button } from 'yp-ui'
</script>

<template>
  <div class="demo-col">
    <div class="demo-row">
      <yp-button link>Default</yp-button>
      <yp-button theme="primary" link>Primary</yp-button>
      <yp-button theme="success" link>Success</yp-button>
      <yp-button theme="info" link>Info</yp-button>
      <yp-button theme="warning" link>Warning</yp-button>
      <yp-button theme="danger" link>Danger</yp-button>
    </div>
    <div class="demo-row">
      <yp-button text>文字按钮</yp-button>
      <yp-button theme="primary" text>Primary</yp-button>
      <yp-button theme="primary" text bg>常显背景</yp-button>
      <yp-button quaternary>Quaternary</yp-button>
      <yp-button secondary>Secondary</yp-button>
      <yp-button strong>Strong</yp-button>
    </div>
  </div>
</template>`,
  react: `import { Button } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-col">
          <div className="demo-row">
            <Button link>Default</Button>
            <Button theme="primary" link>Primary</Button>
            <Button theme="success" link>Success</Button>
            <Button theme="info" link>Info</Button>
            <Button theme="warning" link>Warning</Button>
            <Button theme="danger" link>Danger</Button>
          </div>
          <div className="demo-row">
            <Button text>文字按钮</Button>
            <Button theme="primary" text>Primary</Button>
            <Button theme="primary" text bg>常显背景</Button>
            <Button quaternary>Quaternary</Button>
            <Button secondary>Secondary</Button>
            <Button strong>Strong</Button>
          </div>
        </div>
    </>
  )
}`,
};
export const iconCodes: DemoCodes = {
  vue3: `<script setup>
import { Button } from 'yp-plus'
</script>

<template>
  <div class="demo-row">
    <YpButton theme="primary">
      <template #icon>
        <svg
          viewBox="0 0 16 16"
          width="1em"
          height="1em"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          aria-hidden="true"
        >
          <path d="M8 3v10M3 8h10" stroke-linecap="round" />
        </svg>
      </template>
      新建
    </YpButton>
    <YpButton variant="outline">
      <template #icon>
        <svg
          viewBox="0 0 16 16"
          width="1em"
          height="1em"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          aria-hidden="true"
        >
          <path
            d="M8 10V3M5 5.5L8 2.5l3 3"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path d="M3 12.5h10" stroke-linecap="round" />
        </svg>
      </template>
      上传文件
    </YpButton>
    <YpButton theme="primary" shape="circle">
      <template #icon>
        <svg
          viewBox="0 0 16 16"
          width="1em"
          height="1em"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          aria-hidden="true"
        >
          <path d="M8 3v10M3 8h10" stroke-linecap="round" />
        </svg>
      </template>
    </YpButton>
    <YpButton variant="outline" shape="square">
      <template #icon>
        <svg
          viewBox="0 0 16 16"
          width="1em"
          height="1em"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          aria-hidden="true"
        >
          <circle cx="7" cy="7" r="4.5" />
          <path d="M10.5 10.5L14 14" stroke-linecap="round" />
        </svg>
      </template>
    </YpButton>
  </div>
</template>`,
  vue2: `<script>
import { Button } from 'yp-ui'
</script>

<template>
  <div class="demo-row">
    <yp-button theme="primary">
      <template #icon>
        <svg
          viewBox="0 0 16 16"
          width="1em"
          height="1em"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          aria-hidden="true"
        >
          <path d="M8 3v10M3 8h10" stroke-linecap="round" />
        </svg>
      </template>
      新建
    </yp-button>
    <yp-button variant="outline">
      <template #icon>
        <svg
          viewBox="0 0 16 16"
          width="1em"
          height="1em"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          aria-hidden="true"
        >
          <path
            d="M8 10V3M5 5.5L8 2.5l3 3"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path d="M3 12.5h10" stroke-linecap="round" />
        </svg>
      </template>
      上传文件
    </yp-button>
    <yp-button theme="primary" shape="circle">
      <template #icon>
        <svg
          viewBox="0 0 16 16"
          width="1em"
          height="1em"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          aria-hidden="true"
        >
          <path d="M8 3v10M3 8h10" stroke-linecap="round" />
        </svg>
      </template>
    </yp-button>
    <yp-button variant="outline" shape="square">
      <template #icon>
        <svg
          viewBox="0 0 16 16"
          width="1em"
          height="1em"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          aria-hidden="true"
        >
          <circle cx="7" cy="7" r="4.5" />
          <path d="M10.5 10.5L14 14" stroke-linecap="round" />
        </svg>
      </template>
    </yp-button>
  </div>
</template>`,
  react: `import { Button } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-row">
          <Button theme="primary">
            <>
              <svg
                viewBox="0 0 16 16"
                width="1em"
                height="1em"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                aria-hidden="true"
              >
                <path d="M8 3v10M3 8h10" stroke-linecap="round" />
              </svg>
            </>
            新建
          </Button>
          <Button variant="outline">
            <>
              <svg
                viewBox="0 0 16 16"
                width="1em"
                height="1em"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                aria-hidden="true"
              >
                <path
                  d="M8 10V3M5 5.5L8 2.5l3 3"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path d="M3 12.5h10" stroke-linecap="round" />
              </svg>
            </>
            上传文件
          </Button>
          <Button theme="primary" shape="circle">
            <>
              <svg
                viewBox="0 0 16 16"
                width="1em"
                height="1em"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                aria-hidden="true"
              >
                <path d="M8 3v10M3 8h10" stroke-linecap="round" />
              </svg>
            </>
          </Button>
          <Button variant="outline" shape="square">
            <>
              <svg
                viewBox="0 0 16 16"
                width="1em"
                height="1em"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                aria-hidden="true"
              >
                <circle cx="7" cy="7" r="4.5" />
                <path d="M10.5 10.5L14 14" stroke-linecap="round" />
              </svg>
            </>
          </Button>
        </div>
    </>
  )
}`,
};
export const ghostCodes: DemoCodes = {
  vue3: `<script setup>
import { Button } from 'yp-plus'
</script>

<template>
  <div class="ghost-panel">
    <div class="demo-row">
      <YpButton variant="outline" ghost>幽灵按钮</YpButton>
      <YpButton variant="dashed" ghost>幽灵按钮</YpButton>
      <YpButton variant="text" ghost>幽灵按钮</YpButton>
    </div>
    <div class="demo-row">
      <YpButton theme= "primary"
variant="outline" ghost>幽灵按钮</YpButton>
      <YpButton theme= "success"
variant="outline" ghost>幽灵按钮</YpButton>
      <YpButton theme= "warning"
variant="outline" ghost>幽灵按钮</YpButton>
      <YpButton theme= "danger"
variant="outline" ghost>幽灵按钮</YpButton>
    </div>
  </div>
</template>

<style scoped>
.ghost-panel {
  width: 100%;
  padding: 20px;
  border-radius: 6px;
  background: linear-gradient(135deg, #1a66ff 0%, #0f4fd1 48%, #00a89d 100%);
}
</style>`,
  vue2: `<script>
import { Button } from 'yp-ui'
</script>

<template>
  <div class="ghost-panel">
    <div class="demo-row">
      <yp-button variant="outline" ghost>幽灵按钮</yp-button>
      <yp-button variant="dashed" ghost>幽灵按钮</yp-button>
      <yp-button variant="text" ghost>幽灵按钮</yp-button>
    </div>
    <div class="demo-row">
      <yp-button theme= "primary"
variant="outline" ghost>幽灵按钮</yp-button>
      <yp-button theme= "success"
variant="outline" ghost>幽灵按钮</yp-button>
      <yp-button theme= "warning"
variant="outline" ghost>幽灵按钮</yp-button>
      <yp-button theme= "danger"
variant="outline" ghost>幽灵按钮</yp-button>
    </div>
  </div>
</template>

<style scoped>
.ghost-panel {
  width: 100%;
  padding: 20px;
  border-radius: 6px;
  background: linear-gradient(135deg, #1a66ff 0%, #0f4fd1 48%, #00a89d 100%);
}
</style>`,
  react: `import { Button } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="ghost-panel">
          <div className="demo-row">
            <Button variant="outline" ghost>幽灵按钮</Button>
            <Button variant="dashed" ghost>幽灵按钮</Button>
            <Button variant="text" ghost>幽灵按钮</Button>
          </div>
          <div className="demo-row">
            <Button theme= "primary"
variant="outline" ghost>幽灵按钮</Button>
            <Button theme= "success"
variant="outline" ghost>幽灵按钮</Button>
            <Button theme= "warning"
variant="outline" ghost>幽灵按钮</Button>
            <Button theme= "danger"
variant="outline" ghost>幽灵按钮</Button>
          </div>
        </div>
    </>
  )
}`,
};
export const blockCodes: DemoCodes = {
  vue3: `<script setup>
import { Button } from 'yp-plus'
</script>

<template>
  <div class="demo-col" style="max-width: 360px; width: 100%">
    <YpButton theme= "primary"
variant="base" block>填充按钮</YpButton>
    <YpButton variant="outline" block>描边按钮</YpButton>
    <YpButton variant="dashed" block>虚框按钮</YpButton>
    <YpButton variant="text" block>文字按钮</YpButton>
  </div>
</template>`,
  vue2: `<script>
import { Button } from 'yp-ui'
</script>

<template>
  <div class="demo-col" style="max-width: 360px; width: 100%">
    <yp-button theme= "primary"
variant="base" block>填充按钮</yp-button>
    <yp-button variant="outline" block>描边按钮</yp-button>
    <yp-button variant="dashed" block>虚框按钮</yp-button>
    <yp-button variant="text" block>文字按钮</yp-button>
  </div>
</template>`,
  react: `import { Button } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-col" style="max-width: 360px; width: 100%">
          <Button theme= "primary"
variant="base" block>填充按钮</Button>
          <Button variant="outline" block>描边按钮</Button>
          <Button variant="dashed" block>虚框按钮</Button>
          <Button variant="text" block>文字按钮</Button>
        </div>
    </>
  )
}`,
};
export const themeCodes: DemoCodes = {
  vue3: `<script setup>
import { Button } from 'yp-plus'

import type { ButtonTheme } from 'yp-shared'
const themes = ['default', 'primary', 'danger', 'warning', 'success', 'info']
</script>

<template>
  <div class="demo-col">
    <div v-for="item in themes" :key="item" class="demo-row">
      <YpButton :theme= "item"
variant="base">填充按钮</YpButton>
      <YpButton :theme= "item"
variant="outline">描边按钮</YpButton>
      <YpButton :theme= "item"
variant="dashed">虚框按钮</YpButton>
      <YpButton :theme= "item"
variant="text">文字按钮</YpButton>
    </div>
  </div>
</template>`,
  vue2: `<script>
import { Button } from 'yp-ui'

import type { ButtonTheme } from 'yp-shared'
const themes = ['default', 'primary', 'danger', 'warning', 'success', 'info']
</script>

<template>
  <div class="demo-col">
    <div v-for="item in themes" :key="item" class="demo-row">
      <yp-button :theme= "item"
variant="base">填充按钮</yp-button>
      <yp-button :theme= "item"
variant="outline">描边按钮</yp-button>
      <yp-button :theme= "item"
variant="dashed">虚框按钮</yp-button>
      <yp-button :theme= "item"
variant="text">文字按钮</yp-button>
    </div>
  </div>
</template>`,
  react: `import { Button } from 'yp-react'

export function Demo() {
  const themes = ['default', 'primary', 'danger', 'warning', 'success', 'info']
  return (
    <>
      <div className="demo-col">
          <div :key="item" className="demo-row">
            <Button theme={item} variant="base">填充按钮</Button>
            <Button theme={item} variant="outline">描边按钮</Button>
            <Button theme={item} variant="dashed">虚框按钮</Button>
            <Button theme={item} variant="text">文字按钮</Button>
          </div>
        </div>
    </>
  )
}`,
};
export const colorCodes: DemoCodes = {
  vue3: `<script setup>
import { Button } from 'yp-plus'
</script>

<template>
  <div class="demo-row">
    <YpButton color="#626aef">自定义</YpButton>
    <YpButton color="#626aef" plain>朴素</YpButton>
    <YpButton color="#626aef" text>文字</YpButton>
    <YpButton color="#626aef" link>链接</YpButton>
    <YpButton color="#00a89d" round>圆角</YpButton>
  </div>
</template>`,
  vue2: `<script>
import { Button } from 'yp-ui'
</script>

<template>
  <div class="demo-row">
    <yp-button color="#626aef">自定义</yp-button>
    <yp-button color="#626aef" plain>朴素</yp-button>
    <yp-button color="#626aef" text>文字</yp-button>
    <yp-button color="#626aef" link>链接</yp-button>
    <yp-button color="#00a89d" round>圆角</yp-button>
  </div>
</template>`,
  react: `import { Button } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-row">
          <Button color="#626aef">自定义</Button>
          <Button color="#626aef" plain>朴素</Button>
          <Button color="#626aef" text>文字</Button>
          <Button color="#626aef" link>链接</Button>
          <Button color="#00a89d" round>圆角</Button>
        </div>
    </>
  )
}`,
};
export const statusCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Button } from 'yp-plus'

const pending = ref(false)
function trigger() { pending.value = true
window.setTimeout(() => { pending.value = false }, 2000) }
</script>

<template>
  <div class="demo-row">
    <YpButton disabled>填充按钮</YpButton>
    <YpButton theme="primary" loading>加载中</YpButton>
    <YpButton theme="primary" :loading="pending" @click="trigger">
      {{ pending ? "提交中" : "点击加载" }}
    </YpButton>
  </div>
</template>`,
  vue2: `<script>
import { ref } from 'vue'
import { Button } from 'yp-ui'

const pending = ref(false)
function trigger() { pending.value = true
window.setTimeout(() => { pending.value = false }, 2000) }
</script>

<template>
  <div class="demo-row">
    <yp-button disabled>填充按钮</yp-button>
    <yp-button theme="primary" loading>加载中</yp-button>
    <yp-button theme="primary" :loading="pending" @click="trigger">
      {{ pending ? "提交中" : "点击加载" }}
    </yp-button>
  </div>
</template>`,
  react: `import { useState } from 'react'
import { Button } from 'yp-react'

export function Demo() {
  const [pending, setPending] = useState(false)
function trigger() { pending.value = true
window.setTimeout(() => { pending.value = false }, 2000) }
return (
    <>
      <div className="demo-row">
          <Button disabled>填充按钮</Button>
          <Button theme="primary" loading>加载中</Button>
          <Button theme="primary" loading={pending} onClick={trigger}>
            {{ pending ? "提交中" : "点击加载" }}
          </Button>
        </div>
    </>
  )
}`,
};
export const sizeCodes: DemoCodes = {
  vue3: `<script setup>
import { Button } from 'yp-plus'

import type { ButtonSize } from 'yp-shared'
const sizes = ['sm', 'md', 'lg']
</script>

<template>
  <div class="demo-col">
    <div v-for="item in sizes" :key="item" class="demo-row">
      <YpButton theme="primary" :size= "item"
variant="base">填充按钮</YpButton>
      <YpButton :size= "item"
variant="outline">描边按钮</YpButton>
      <YpButton :size= "item"
variant="dashed">虚框按钮</YpButton>
      <YpButton :size= "item"
variant="text">文字按钮</YpButton>
    </div>
  </div>
</template>`,
  vue2: `<script>
import { Button } from 'yp-ui'

import type { ButtonSize } from 'yp-shared'
const sizes = ['sm', 'md', 'lg']
</script>

<template>
  <div class="demo-col">
    <div v-for="item in sizes" :key="item" class="demo-row">
      <yp-button theme="primary" :size= "item"
variant="base">填充按钮</yp-button>
      <yp-button :size= "item"
variant="outline">描边按钮</yp-button>
      <yp-button :size= "item"
variant="dashed">虚框按钮</yp-button>
      <yp-button :size= "item"
variant="text">文字按钮</yp-button>
    </div>
  </div>
</template>`,
  react: `import { Button } from 'yp-react'

export function Demo() {
  const sizes = ['sm', 'md', 'lg']
  return (
    <>
      <div className="demo-col">
          <div :key="item" className="demo-row">
            <Button theme="primary" size={item} variant="base">填充按钮</Button>
            <Button size={item} variant="outline">描边按钮</Button>
            <Button size={item} variant="dashed">虚框按钮</Button>
            <Button size={item} variant="text">文字按钮</Button>
          </div>
        </div>
    </>
  )
}`,
};
export const shapeCodes: DemoCodes = {
  vue3: `<script setup>
import { Button } from 'yp-plus'
</script>

<template>
  <div class="demo-col">
    <div class="demo-row">
      <YpButton theme="primary" shape="rectangle">填充按钮</YpButton>
      <YpButton theme="primary" shape="square">
        <template #icon><span aria-hidden="true">+</span></template>
      </YpButton>
      <YpButton theme="primary" shape="round">填充按钮</YpButton>
      <YpButton theme="primary" shape="circle">
        <template #icon><span aria-hidden="true">+</span></template>
      </YpButton>
    </div>
    <div class="demo-row">
      <YpButton variant="outline" shape="rectangle">描边按钮</YpButton>
      <YpButton variant="outline" shape="square">
        <template #icon><span aria-hidden="true">+</span></template>
      </YpButton>
      <YpButton variant="outline" shape="round">描边按钮</YpButton>
      <YpButton variant="outline" shape="circle">
        <template #icon><span aria-hidden="true">+</span></template>
      </YpButton>
    </div>
  </div>
</template>`,
  vue2: `<script>
import { Button } from 'yp-ui'
</script>

<template>
  <div class="demo-col">
    <div class="demo-row">
      <yp-button theme="primary" shape="rectangle">填充按钮</yp-button>
      <yp-button theme="primary" shape="square">
        <template #icon><span aria-hidden="true">+</span></template>
      </yp-button>
      <yp-button theme="primary" shape="round">填充按钮</yp-button>
      <yp-button theme="primary" shape="circle">
        <template #icon><span aria-hidden="true">+</span></template>
      </yp-button>
    </div>
    <div class="demo-row">
      <yp-button variant="outline" shape="rectangle">描边按钮</yp-button>
      <yp-button variant="outline" shape="square">
        <template #icon><span aria-hidden="true">+</span></template>
      </yp-button>
      <yp-button variant="outline" shape="round">描边按钮</yp-button>
      <yp-button variant="outline" shape="circle">
        <template #icon><span aria-hidden="true">+</span></template>
      </yp-button>
    </div>
  </div>
</template>`,
  react: `import { Button } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-col">
          <div className="demo-row">
            <Button theme="primary" shape="rectangle">填充按钮</Button>
            <Button theme="primary" shape="square">
              <><span aria-hidden="true">+</span></>
            </Button>
            <Button theme="primary" shape="round">填充按钮</Button>
            <Button theme="primary" shape="circle">
              <><span aria-hidden="true">+</span></>
            </Button>
          </div>
          <div className="demo-row">
            <Button variant="outline" shape="rectangle">描边按钮</Button>
            <Button variant="outline" shape="square">
              <><span aria-hidden="true">+</span></>
            </Button>
            <Button variant="outline" shape="round">描边按钮</Button>
            <Button variant="outline" shape="circle">
              <><span aria-hidden="true">+</span></>
            </Button>
          </div>
        </div>
    </>
  )
}`,
};
export const tagCodes: DemoCodes = {
  vue3: `<script setup>
import { Button } from 'yp-plus'
</script>

<template>
  <div class="demo-row">
    <YpButton>button</YpButton>
    <YpButton tag="div" role="button">div</YpButton>
    <YpButton
      theme="primary"
      tag="a"
      href="https://github.com"
      target="_blank"
      rel="noreferrer"
    >
      a:href
    </YpButton>
  </div>
</template>`,
  vue2: `<script>
import { Button } from 'yp-ui'
</script>

<template>
  <div class="demo-row">
    <yp-button>button</yp-button>
    <yp-button tag="div" role="button">div</yp-button>
    <yp-button
      theme="primary"
      tag="a"
      href="https://github.com"
      target="_blank"
      rel="noreferrer"
    >
      a:href
    </yp-button>
  </div>
</template>`,
  react: `import { Button } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-row">
          <Button>button</Button>
          <Button tag="div" role="button">div</Button>
          <Button
            theme="primary"
            tag="a"
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
          >
            a:href
          </Button>
        </div>
    </>
  )
}`,
};
export const groupBasicCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, ButtonGroup, YpButton, YpButtonGroup } from 'yp-plus'
</script>

<template>
  <div class="demo-col">
    <YpButtonGroup>
      <YpButton>Left</YpButton> <YpButton>Middle</YpButton>
      <YpButton>Right</YpButton>
    </YpButtonGroup>
  </div>
</template>`,
  vue2: `<script>
import { Button, ButtonGroup, YpButton, YpButtonGroup } from 'yp-ui'
</script>

<template>
  <div class="demo-col">
    <yp-button-group>
      <yp-button>Left</yp-button> <yp-button>Middle</yp-button>
      <yp-button>Right</yp-button>
    </yp-button-group>
  </div>
</template>`,
  react: `import { Button, ButtonGroup, YpButton, YpButtonGroup } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-col">
          <ButtonGroup>
            <Button>Left</Button> <Button>Middle</Button>
            <Button>Right</Button>
          </ButtonGroup>
        </div>
    </>
  )
}`,
};
export const groupSizeCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, ButtonGroup, YpButton, YpButtonGroup } from 'yp-plus'
</script>

<template>
  <div class="demo-col">
    <YpButtonGroup size="sm">
      <YpButton>Small</YpButton> <YpButton>Small</YpButton>
      <YpButton>Small</YpButton>
    </YpButtonGroup>
    <YpButtonGroup size="md">
      <YpButton>Medium</YpButton> <YpButton>Medium</YpButton>
      <YpButton>Medium</YpButton>
    </YpButtonGroup>
    <YpButtonGroup size="lg">
      <YpButton>Large</YpButton> <YpButton>Large</YpButton>
      <YpButton>Large</YpButton>
    </YpButtonGroup>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}
</style>`,
  vue2: `<script>
import { Button, ButtonGroup, YpButton, YpButtonGroup } from 'yp-ui'
</script>

<template>
  <div class="demo-col">
    <yp-button-group size="sm">
      <yp-button>Small</yp-button> <yp-button>Small</yp-button>
      <yp-button>Small</yp-button>
    </yp-button-group>
    <yp-button-group size="md">
      <yp-button>Medium</yp-button> <yp-button>Medium</yp-button>
      <yp-button>Medium</yp-button>
    </yp-button-group>
    <yp-button-group size="lg">
      <yp-button>Large</yp-button> <yp-button>Large</yp-button>
      <yp-button>Large</yp-button>
    </yp-button-group>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}
</style>`,
  react: `import { Button, ButtonGroup, YpButton, YpButtonGroup } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-col">
          <ButtonGroup size="sm">
            <Button>Small</Button> <Button>Small</Button>
            <Button>Small</Button>
          </ButtonGroup>
          <ButtonGroup size="md">
            <Button>Medium</Button> <Button>Medium</Button>
            <Button>Medium</Button>
          </ButtonGroup>
          <ButtonGroup size="lg">
            <Button>Large</Button> <Button>Large</Button>
            <Button>Large</Button>
          </ButtonGroup>
        </div>
    </>
  )
}`,
};
export const groupTypeCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, ButtonGroup, YpButton, YpButtonGroup } from 'yp-plus'
</script>

<template>
  <div class="demo-col">
    <YpButtonGroup type="primary">
      <YpButton>Primary</YpButton> <YpButton>Primary</YpButton>
      <YpButton>Primary</YpButton>
    </YpButtonGroup>
    <YpButtonGroup theme="success">
      <YpButton>Success</YpButton> <YpButton>Success</YpButton>
      <YpButton>Success</YpButton>
    </YpButtonGroup>
    <YpButtonGroup type="danger">
      <YpButton>Danger</YpButton> <YpButton disabled>Disabled</YpButton>
      <YpButton>Danger</YpButton>
    </YpButtonGroup>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}
</style>`,
  vue2: `<script>
import { Button, ButtonGroup, YpButton, YpButtonGroup } from 'yp-ui'
</script>

<template>
  <div class="demo-col">
    <yp-button-group type="primary">
      <yp-button>Primary</yp-button> <yp-button>Primary</yp-button>
      <yp-button>Primary</yp-button>
    </yp-button-group>
    <yp-button-group theme="success">
      <yp-button>Success</yp-button> <yp-button>Success</yp-button>
      <yp-button>Success</yp-button>
    </yp-button-group>
    <yp-button-group type="danger">
      <yp-button>Danger</yp-button> <yp-button disabled>Disabled</yp-button>
      <yp-button>Danger</yp-button>
    </yp-button-group>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}
</style>`,
  react: `import { Button, ButtonGroup, YpButton, YpButtonGroup } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-col">
          <ButtonGroup type="primary">
            <Button>Primary</Button> <Button>Primary</Button>
            <Button>Primary</Button>
          </ButtonGroup>
          <ButtonGroup theme="success">
            <Button>Success</Button> <Button>Success</Button>
            <Button>Success</Button>
          </ButtonGroup>
          <ButtonGroup type="danger">
            <Button>Danger</Button> <Button disabled>Disabled</Button>
            <Button>Danger</Button>
          </ButtonGroup>
        </div>
    </>
  )
}`,
};
export const groupVerticalCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, ButtonGroup, YpButton, YpButtonGroup } from 'yp-plus'
</script>

<template>
  <div class="demo-row">
    <YpButtonGroup vertical>
      <YpButton>Top</YpButton> <YpButton>Middle</YpButton>
      <YpButton>Bottom</YpButton>
    </YpButtonGroup>
    <YpButtonGroup direction="vertical" type="primary">
      <YpButton>上</YpButton> <YpButton>中</YpButton> <YpButton>下</YpButton>
    </YpButtonGroup>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  gap: 24px;
  align-items: flex-start;
}
</style>`,
  vue2: `<script>
import { Button, ButtonGroup, YpButton, YpButtonGroup } from 'yp-ui'
</script>

<template>
  <div class="demo-row">
    <yp-button-group vertical>
      <yp-button>Top</yp-button> <yp-button>Middle</yp-button>
      <yp-button>Bottom</yp-button>
    </yp-button-group>
    <yp-button-group direction="vertical" type="primary">
      <yp-button>上</yp-button> <yp-button>中</yp-button> <yp-button>下</yp-button>
    </yp-button-group>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  gap: 24px;
  align-items: flex-start;
}
</style>`,
  react: `import { Button, ButtonGroup, YpButton, YpButtonGroup } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-row">
          <ButtonGroup vertical>
            <Button>Top</Button> <Button>Middle</Button>
            <Button>Bottom</Button>
          </ButtonGroup>
          <ButtonGroup direction="vertical" type="primary">
            <Button>上</Button> <Button>中</Button> <Button>下</Button>
          </ButtonGroup>
        </div>
    </>
  )
}`,
};
