import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, Result } from 'yp-plus'
</script>

<template>
  <div class="row">
    <YpResult icon="primary" title="主要提示" sub-title="请根据提示进行操作">
      <template #extra> <YpButton theme="primary">返回</YpButton> </template>
    </YpResult>
    <YpResult status="success" title="成功提示" sub-title="请根据提示进行操作">
      <template #extra> <YpButton theme="primary">返回</YpButton> </template>
    </YpResult>
    <YpResult status="warning" title="警告提示" sub-title="请根据提示进行操作">
      <template #extra> <YpButton theme="primary">返回</YpButton> </template>
    </YpResult>
    <YpResult status="error" title="错误提示" sub-title="请根据提示进行操作">
      <template #extra> <YpButton theme="primary">返回</YpButton> </template>
    </YpResult>
    <YpResult status="info" title="信息提示">
      <template #sub-title>
        <p class="slot-sub">使用插槽自定义副标题</p>
      </template>
      <template #extra> <YpButton theme="primary">返回</YpButton> </template>
    </YpResult>
  </div>
</template>

<style scoped>
.row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 0;
  align-items: start;
}
.row :deep(.yp-result) {
  padding: 24px 12px;
}
.slot-sub {
  margin: 0;
  color: var(--yp-color-text-secondary, #606266);
  font-size: 14px;
  line-height: 1.3;
}
</style>`,
  vue2: `<script>
import { Button, Result } from 'yp-ui'
</script>

<template>
  <div class="row">
    <yp-result icon="primary" title="主要提示" sub-title="请根据提示进行操作">
      <template #extra> <yp-button theme="primary">返回</yp-button> </template>
    </yp-result>
    <yp-result status="success" title="成功提示" sub-title="请根据提示进行操作">
      <template #extra> <yp-button theme="primary">返回</yp-button> </template>
    </yp-result>
    <yp-result status="warning" title="警告提示" sub-title="请根据提示进行操作">
      <template #extra> <yp-button theme="primary">返回</yp-button> </template>
    </yp-result>
    <yp-result status="error" title="错误提示" sub-title="请根据提示进行操作">
      <template #extra> <yp-button theme="primary">返回</yp-button> </template>
    </yp-result>
    <yp-result status="info" title="信息提示">
      <template #sub-title>
        <p class="slot-sub">使用插槽自定义副标题</p>
      </template>
      <template #extra> <yp-button theme="primary">返回</yp-button> </template>
    </yp-result>
  </div>
</template>

<style scoped>
.row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 0;
  align-items: start;
}
.row :deep(.yp-result) {
  padding: 24px 12px;
}
.slot-sub {
  margin: 0;
  color: var(--yp-color-text-secondary, #606266);
  font-size: 14px;
  line-height: 1.3;
}
</style>`,
  react: `import { Button, Result } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="row">
          <Result icon="primary" title="主要提示" subTitle="请根据提示进行操作">
            <> <Button theme="primary">返回</Button> </>
          </Result>
          <Result status="success" title="成功提示" subTitle="请根据提示进行操作">
            <> <Button theme="primary">返回</Button> </>
          </Result>
          <Result status="warning" title="警告提示" subTitle="请根据提示进行操作">
            <> <Button theme="primary">返回</Button> </>
          </Result>
          <Result status="error" title="错误提示" subTitle="请根据提示进行操作">
            <> <Button theme="primary">返回</Button> </>
          </Result>
          <Result status="info" title="信息提示">
            <>
              <p className="slot-sub">使用插槽自定义副标题</p>
            </>
            <> <Button theme="primary">返回</Button> </>
          </Result>
        </div>
    </>
  )
}`,
};

export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, Result } from 'yp-plus'
</script>

<template>
  <YpResult
    status="success"
    title="提交成功"
    description="订单已创建，可在订单中心查看进度"
  >
    <template #extra>
      <YpButton theme="primary">查看订单</YpButton>
      <YpButton>返回首页</YpButton>
    </template>
  </YpResult>
</template>`,
  vue2: `<script>
import { Button, Result } from 'yp-ui'
</script>

<template>
  <yp-result
    status="success"
    title="提交成功"
    description="订单已创建，可在订单中心查看进度"
  >
    <template #extra>
      <yp-button theme="primary">查看订单</yp-button>
      <yp-button>返回首页</yp-button>
    </template>
  </yp-result>
</template>`,
  react: `import { Button, Result } from 'yp-react'

export function Demo() {
  return (
    <>
      <Result
          status="success"
          title="提交成功"
          description="订单已创建，可在订单中心查看进度"
        >
          <>
            <Button theme="primary">查看订单</Button>
            <Button>返回首页</Button>
          </>
        </Result>
    </>
  )
}`,
};

export const customCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, Result } from 'yp-plus'
</script>

<template>
  <div class="stack">
    <YpResult
      icon="primary"
      title="自定义图标状态"
      subtitle="可用 icon 传预设；亦支持 theme / description 别名"
    />
    <YpResult title="自定义插图" sub-title="通过 #icon 插槽完全自定义">
      <template #icon> <span class="custom-badge">OK</span> </template>
      <template #extra> <YpButton theme="primary">知道了</YpButton> </template>
    </YpResult>
  </div>
</template>

<style scoped>
.stack {
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.custom-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: var(--yp-color-primary);
  color: #fff;
  font-size: 16px;
  font-weight: 600;
}
</style>`,
  vue2: `<script>
import { Button, Result } from 'yp-ui'
</script>

<template>
  <div class="stack">
    <yp-result
      icon="primary"
      title="自定义图标状态"
      subtitle="可用 icon 传预设；亦支持 theme / description 别名"
    />
    <yp-result title="自定义插图" sub-title="通过 #icon 插槽完全自定义">
      <template #icon> <span class="custom-badge">OK</span> </template>
      <template #extra> <yp-button theme="primary">知道了</yp-button> </template>
    </yp-result>
  </div>
</template>

<style scoped>
.stack {
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.custom-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: var(--yp-color-primary);
  color: #fff;
  font-size: 16px;
  font-weight: 600;
}
</style>`,
  react: `import { Button, Result } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="stack">
          <Result
            icon="primary"
            title="自定义图标状态"
            subtitle="可用 icon 传预设；亦支持 theme / description 别名" />
          <Result title="自定义插图" subTitle="通过 #icon 插槽完全自定义">
            <> <span className="custom-badge">OK</span> </>
            <> <Button theme="primary">知道了</Button> </>
          </Result>
        </div>
    </>
  )
}`,
};

export const sizeCodes: DemoCodes = {
  vue3: `<script setup>
import { Result } from 'yp-plus'
</script>

<template>
  <div class="row">
    <YpResult
      status="info"
      size="sm"
      title="小尺寸"
      description="size=sm / small"
    />
    <YpResult
      status="info"
      size="md"
      title="中尺寸"
      description="size=md / medium"
    />
    <YpResult
      status="info"
      size="lg"
      title="大尺寸"
      description="size=lg / large / huge"
    />
  </div>
</template>

<style scoped>
.row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
}
</style>`,
  vue2: `<script>
import { Result } from 'yp-ui'
</script>

<template>
  <div class="row">
    <yp-result
      status="info"
      size="sm"
      title="小尺寸"
      description="size=sm / small"
    />
    <yp-result
      status="info"
      size="md"
      title="中尺寸"
      description="size=md / medium"
    />
    <yp-result
      status="info"
      size="lg"
      title="大尺寸"
      description="size=lg / large / huge"
    />
  </div>
</template>

<style scoped>
.row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
}
</style>`,
  react: `import { Result } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="row">
          <Result
            status="info"
            size="sm"
            title="小尺寸"
            description="size=sm / small" />
          <Result
            status="info"
            size="md"
            title="中尺寸"
            description="size=md / medium" />
          <Result
            status="info"
            size="lg"
            title="大尺寸"
            description="size=lg / large / huge" />
        </div>
    </>
  )
}`,
};
