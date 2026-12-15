import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, Tooltip } from 'yp-plus'
</script>

<template>
  <div class="demo-row">
    <YpTooltip title="提示文字"> <YpButton>悬停我</YpButton> </YpTooltip>
    <YpTooltip content="EP content 别名">
      <YpButton>content</YpButton>
    </YpTooltip>
    <YpTooltip title="下方提示" placement="bottom">
      <YpButton>bottom</YpButton>
    </YpTooltip>
    <YpTooltip title="左侧" placement="left">
      <YpButton>left</YpButton>
    </YpTooltip>
    <YpTooltip title="右侧" placement="right">
      <YpButton>right</YpButton>
    </YpTooltip>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>`,
  vue2: `<script>
import { Button, Tooltip } from 'yp-ui'
</script>

<template>
  <div class="demo-row">
    <yp-tooltip title="提示文字"> <yp-button>悬停我</yp-button> </yp-tooltip>
    <yp-tooltip content="EP content 别名">
      <yp-button>content</yp-button>
    </yp-tooltip>
    <yp-tooltip title="下方提示" placement="bottom">
      <yp-button>bottom</yp-button>
    </yp-tooltip>
    <yp-tooltip title="左侧" placement="left">
      <yp-button>left</yp-button>
    </yp-tooltip>
    <yp-tooltip title="右侧" placement="right">
      <yp-button>right</yp-button>
    </yp-tooltip>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>`,
  react: `import { Button, Tooltip } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-row">
          <Tooltip title="提示文字"> <Button>悬停我</Button> </Tooltip>
          <Tooltip content="EP content 别名">
            <Button>content</Button>
          </Tooltip>
          <Tooltip title="下方提示" placement="bottom">
            <Button>bottom</Button>
          </Tooltip>
          <Tooltip title="左侧" placement="left">
            <Button>left</Button>
          </Tooltip>
          <Tooltip title="右侧" placement="right">
            <Button>right</Button>
          </Tooltip>
        </div>
    </>
  )
}`,
};

export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, Tooltip } from 'yp-plus'
</script>

<template>
  <div class="demo-row">
    <YpTooltip title="点击显示" trigger="click">
      <YpButton>点击</YpButton>
    </YpTooltip>
    <YpTooltip title="聚焦显示" trigger="focus">
      <YpButton>聚焦</YpButton>
    </YpTooltip>
    <YpTooltip title="右键显示" trigger="contextmenu">
      <YpButton>右键</YpButton>
    </YpTooltip>
    <YpTooltip title="禁用态" disabled>
      <YpButton disabled>禁用</YpButton>
    </YpTooltip>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>`,
  vue2: `<script>
import { Button, Tooltip } from 'yp-ui'
</script>

<template>
  <div class="demo-row">
    <yp-tooltip title="点击显示" trigger="click">
      <yp-button>点击</yp-button>
    </yp-tooltip>
    <yp-tooltip title="聚焦显示" trigger="focus">
      <yp-button>聚焦</yp-button>
    </yp-tooltip>
    <yp-tooltip title="右键显示" trigger="contextmenu">
      <yp-button>右键</yp-button>
    </yp-tooltip>
    <yp-tooltip title="禁用态" disabled>
      <yp-button disabled>禁用</yp-button>
    </yp-tooltip>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>`,
  react: `import { Button, Tooltip } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-row">
          <Tooltip title="点击显示" trigger="click">
            <Button>点击</Button>
          </Tooltip>
          <Tooltip title="聚焦显示" trigger="focus">
            <Button>聚焦</Button>
          </Tooltip>
          <Tooltip title="右键显示" trigger="contextmenu">
            <Button>右键</Button>
          </Tooltip>
          <Tooltip title="禁用态" disabled>
            <Button disabled>禁用</Button>
          </Tooltip>
        </div>
    </>
  )
}`,
};

export const themeCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, Tooltip } from 'yp-plus'
</script>

<template>
  <div class="demo-row">
    <YpTooltip title="深色主题（默认）" effect="dark">
      <YpButton>dark</YpButton>
    </YpTooltip>
    <YpTooltip title="浅色主题" effect="light">
      <YpButton>light</YpButton>
    </YpTooltip>
    <YpTooltip title="自定义颜色" color="#2ba471">
      <YpButton>color</YpButton>
    </YpTooltip>
    <YpTooltip title="无箭头" :show-arrow="false">
      <YpButton>无箭头</YpButton>
    </YpTooltip>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>`,
  vue2: `<script>
import { Button, Tooltip } from 'yp-ui'
</script>

<template>
  <div class="demo-row">
    <yp-tooltip title="深色主题（默认）" effect="dark">
      <yp-button>dark</yp-button>
    </yp-tooltip>
    <yp-tooltip title="浅色主题" effect="light">
      <yp-button>light</yp-button>
    </yp-tooltip>
    <yp-tooltip title="自定义颜色" color="#2ba471">
      <yp-button>color</yp-button>
    </yp-tooltip>
    <yp-tooltip title="无箭头" :show-arrow="false">
      <yp-button>无箭头</yp-button>
    </yp-tooltip>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>`,
  react: `import { Button, Tooltip } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-row">
          <Tooltip title="深色主题（默认）" effect="dark">
            <Button>dark</Button>
          </Tooltip>
          <Tooltip title="浅色主题" effect="light">
            <Button>light</Button>
          </Tooltip>
          <Tooltip title="自定义颜色" color="#2ba471">
            <Button>color</Button>
          </Tooltip>
          <Tooltip title="无箭头" showArrow={false}>
            <Button>无箭头</Button>
          </Tooltip>
        </div>
    </>
  )
}`,
};

export const delayCodes: DemoCodes = {
  vue3: `<script setup>
import { Button, Tooltip } from 'yp-plus'
</script>

<template>
  <div class="demo-row">
    <YpTooltip title="延迟 500ms 显示" :delay="500" :duration="200">
      <YpButton>延迟显示</YpButton>
    </YpTooltip>
    <YpTooltip
      title="秒级延迟"
      :mouse-enter-delay="0.3"
      :mouse-leave-delay="0.2"
    >
      <YpButton>秒级 delay</YpButton>
    </YpTooltip>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>`,
  vue2: `<script>
import { Button, Tooltip } from 'yp-ui'
</script>

<template>
  <div class="demo-row">
    <yp-tooltip title="延迟 500ms 显示" :delay="500" :duration="200">
      <yp-button>延迟显示</yp-button>
    </yp-tooltip>
    <yp-tooltip
      title="秒级延迟"
      :mouse-enter-delay="0.3"
      :mouse-leave-delay="0.2"
    >
      <yp-button>秒级 delay</yp-button>
    </yp-tooltip>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>`,
  react: `import { Button, Tooltip } from 'yp-react'

export function Demo() {
  return (
    <>
      <div className="demo-row">
          <Tooltip title="延迟 500ms 显示" delay={500} duration={200}>
            <Button>延迟显示</Button>
          </Tooltip>
          <Tooltip
            title="秒级延迟"
            mouseEnterDelay={0.3}
            mouseLeaveDelay={0.2}
          >
            <Button>秒级 delay</Button>
          </Tooltip>
        </div>
    </>
  )
}`,
};
