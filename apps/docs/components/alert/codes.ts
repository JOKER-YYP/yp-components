import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { Alert } from 'yp-plus'
</script>

<template>
  <div class="demo-col">
    <YpAlert type="success" title="成功提示" description="一切正常" />
    <YpAlert type="info" title="信息提示" description="这是一条普通信息" />
    <YpAlert type="warning" title="警告提示" description="请注意风险" />
    <YpAlert type="danger" title="错误提示" description="请检查后重试" />
    <YpAlert type="error" title="error → danger" description="别名映射" />
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>`,
  vue2: `<script>
import { Alert } from 'yp-ui'
</script>

<template>
  <div class="demo-col">
    <yp-alert type="success" title="成功提示" description="一切正常" />
    <yp-alert type="info" title="信息提示" description="这是一条普通信息" />
    <yp-alert type="warning" title="警告提示" description="请注意风险" />
    <yp-alert type="danger" title="错误提示" description="请检查后重试" />
    <yp-alert type="error" title="error → danger" description="别名映射" />
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>`,
  react: `import { Alert } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-col">
          <Alert type="success" title="成功提示" description="一切正常" />
          <Alert type="info" title="信息提示" description="这是一条普通信息" />
          <Alert type="warning" title="警告提示" description="请注意风险" />
          <Alert type="danger" title="错误提示" description="请检查后重试" />
          <Alert type="error" title="error → danger" description="别名映射" />
        </div>
    </>
  )
}`,
};

export const closableCodes: DemoCodes = {
  vue3: `<script setup>
import { Alert } from 'yp-plus'

function onClose() {}
</script>

<template>
  <div class="demo-col">
    <YpAlert
      type="success"
      title="不可关闭"
      description="closable 默认 false"
    />
    <YpAlert
      type="info"
      title="可关闭"
      description="点击右侧关闭"
      closable
      @close="onClose"
    />
    <YpAlert
      type="warning"
      title="自定义关闭文案"
      close-text="知道了"
      closable
    />
    <YpAlert theme="error" title="TD closeBtn 文案" :close-btn="'关闭'" />
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>`,
  vue2: `<script>
import { Alert } from 'yp-ui'

function onClose() {}
</script>

<template>
  <div class="demo-col">
    <yp-alert
      type="success"
      title="不可关闭"
      description="closable 默认 false"
    />
    <yp-alert
      type="info"
      title="可关闭"
      description="点击右侧关闭"
      closable
      @close="onClose"
    />
    <yp-alert
      type="warning"
      title="自定义关闭文案"
      close-text="知道了"
      closable
    />
    <yp-alert theme="error" title="TD closeBtn 文案" :close-btn="'关闭'" />
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>`,
  react: `import { Alert } from 'yp-react'

export function Demo() {
  function onClose() {}
  return (
    <>
      <div className="demo-col">
          <Alert
            type="success"
            title="不可关闭"
            description="closable 默认 false" />
          <Alert
            type="info"
            title="可关闭"
            description="点击右侧关闭"
            closable
            onClose={onClose} />
          <Alert
            type="warning"
            title="自定义关闭文案"
            closeText="知道了"
            closable />
          <Alert theme="error" title="TD closeBtn 文案" closeBtn={'关闭'} />
        </div>
    </>
  )
}`,
};

export const effectCodes: DemoCodes = {
  vue3: `<script setup>
import { Alert } from 'yp-plus'
</script>

<template>
  <div class="demo-col">
    <YpAlert
      type="success"
      title="light / filled（默认）"
      description="浅色底"
    />
    <YpAlert
      type="info"
      title="outlined"
      description="描边为主"
      variant="outlined"
    />
    <YpAlert
      type="warning"
      title="dark effect"
      description="实色底（EP effect=dark）"
      effect="dark"
    />
    <YpAlert
      type="danger"
      title="dark + 可关闭"
      effect="dark"
      closable
      close-text="Got it"
    />
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>`,
  vue2: `<script>
import { Alert } from 'yp-ui'
</script>

<template>
  <div class="demo-col">
    <yp-alert
      type="success"
      title="light / filled（默认）"
      description="浅色底"
    />
    <yp-alert
      type="info"
      title="outlined"
      description="描边为主"
      variant="outlined"
    />
    <yp-alert
      type="warning"
      title="dark effect"
      description="实色底（EP effect=dark）"
      effect="dark"
    />
    <yp-alert
      type="danger"
      title="dark + 可关闭"
      effect="dark"
      closable
      close-text="Got it"
    />
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>`,
  react: `import { Alert } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-col">
          <Alert
            type="success"
            title="light / filled（默认）"
            description="浅色底" />
          <Alert
            type="info"
            title="outlined"
            description="描边为主"
            variant="outlined" />
          <Alert
            type="warning"
            title="dark effect"
            description="实色底（EP effect=dark）"
            effect="dark" />
          <Alert
            type="danger"
            title="dark + 可关闭"
            effect="dark"
            closable
            closeText="Got it" />
        </div>
    </>
  )
}`,
};

export const bannerCodes: DemoCodes = {
  vue3: `<script setup>
import { Alert } from 'yp-plus'
</script>

<template>
  <div class="demo-col">
    <YpAlert
      banner
      type="warning"
      title="通栏提醒"
      description="Ant banner 模式"
    />
    <YpAlert banner type="info" message="仅 message 内容" :show-icon="true" />
    <YpAlert center type="success" title="居中内容" description="EP center" />
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>`,
  vue2: `<script>
import { Alert } from 'yp-ui'
</script>

<template>
  <div class="demo-col">
    <yp-alert
      banner
      type="warning"
      title="通栏提醒"
      description="Ant banner 模式"
    />
    <yp-alert banner type="info" message="仅 message 内容" :show-icon="true" />
    <yp-alert center type="success" title="居中内容" description="EP center" />
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>`,
  react: `import { Alert } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-col">
          <Alert
            banner
            type="warning"
            title="通栏提醒"
            description="Ant banner 模式" />
          <Alert banner type="info" message="仅 message 内容" showIcon={true} />
          <Alert center type="success" title="居中内容" description="EP center" />
        </div>
    </>
  )
}`,
};

export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { Alert } from 'yp-plus'
</script>

<template>
  <div class="demo-col">
    <YpAlert
      type="info"
      title="无图标"
      description="showIcon=false"
      :show-icon="false"
    />
    <YpAlert type="success" title="自定义图标" description="icon 插槽" closable>
      <template #icon>👍</template>
    </YpAlert>
    <YpAlert type="warning" title="带操作" description="右侧操作区">
      <template #action>
        <a class="link" href="javascript:;">详情</a>
      </template>
    </YpAlert>
    <YpAlert type="danger" title="TD operation" message="操作区别名">
      <template #operation>
        <a class="link" href="javascript:;">重试</a>
      </template>
    </YpAlert>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.link {
  color: inherit;
  font-weight: 600;
  text-decoration: none;
}
.link:hover {
  text-decoration: underline;
}
</style>`,
  vue2: `<script>
import { Alert } from 'yp-ui'
</script>

<template>
  <div class="demo-col">
    <yp-alert
      type="info"
      title="无图标"
      description="showIcon=false"
      :show-icon="false"
    />
    <yp-alert type="success" title="自定义图标" description="icon 插槽" closable>
      <template #icon>👍</template>
    </yp-alert>
    <yp-alert type="warning" title="带操作" description="右侧操作区">
      <template #action>
        <a class="link" href="javascript:;">详情</a>
      </template>
    </yp-alert>
    <yp-alert type="danger" title="TD operation" message="操作区别名">
      <template #operation>
        <a class="link" href="javascript:;">重试</a>
      </template>
    </yp-alert>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.link {
  color: inherit;
  font-weight: 600;
  text-decoration: none;
}
.link:hover {
  text-decoration: underline;
}
</style>`,
  react: `import { Alert } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-col">
          <Alert
            type="info"
            title="无图标"
            description="showIcon=false"
            showIcon={false} />
          <Alert type="success" title="自定义图标" description="icon 插槽" closable>
            <>👍</>
          </Alert>
          <Alert type="warning" title="带操作" description="右侧操作区">
            <>
              <a className="link" href="javascript:;">详情</a>
            </>
          </Alert>
          <Alert type="danger" title="TD operation" message="操作区别名">
            <>
              <a className="link" href="javascript:;">重试</a>
            </>
          </Alert>
        </div>
    </>
  )
}`,
};
