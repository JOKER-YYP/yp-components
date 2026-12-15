import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { Ellipsis } from 'yp-plus'
</script>

<template>
  <YpEllipsis :max-width="240">
    这是一段较长的说明文字，超出容器宽度时将被省略显示，悬停可查看全文。
  </YpEllipsis>
</template>`,
  vue2: `<script>
import { Ellipsis } from 'yp-ui'
</script>

<template>
  <yp-ellipsis :max-width="240">
    这是一段较长的说明文字，超出容器宽度时将被省略显示，悬停可查看全文。
  </yp-ellipsis>
</template>`,
  react: `import { Ellipsis } from 'yp-react'

export function Demo() {
  return (
    <>
      <Ellipsis maxWidth={240}>
          这是一段较长的说明文字，超出容器宽度时将被省略显示，悬停可查看全文。
        </Ellipsis>
    </>
  )
}`,
};

export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { Ellipsis } from 'yp-plus'
</script>

<template>
  <YpEllipsis :lines="2" :max-width="320" expandable>
    多行内容示例：第一行说明文字会正常换行显示。第二行继续补充细节描述。第三行以及之后的内容在收起态会被省略，点击展开可查看全部。
  </YpEllipsis>
</template>`,
  vue2: `<script>
import { Ellipsis } from 'yp-ui'
</script>

<template>
  <yp-ellipsis :lines="2" :max-width="320" expandable>
    多行内容示例：第一行说明文字会正常换行显示。第二行继续补充细节描述。第三行以及之后的内容在收起态会被省略，点击展开可查看全部。
  </yp-ellipsis>
</template>`,
  react: `import { Ellipsis } from 'yp-react'

export function Demo() {
  return (
    <>
      <Ellipsis lines={2} maxWidth={320} expandable>
          多行内容示例：第一行说明文字会正常换行显示。第二行继续补充细节描述。第三行以及之后的内容在收起态会被省略，点击展开可查看全部。
        </Ellipsis>
    </>
  )
}`,
};

export const expandClickCodes: DemoCodes = {
  vue3: `<script setup>
import { Ellipsis } from 'yp-plus'
</script>

<template>
  <YpEllipsis
    :line-clamp="2"
    :max-width="360"
    expand-trigger="click"
    :tooltip="false"
  >
    点击这段被省略的文本即可展开全文；再次点击可收起。此模式
    expandTrigger="click"，通常关闭 tooltip 以免与点击交互冲突。
  </YpEllipsis>
</template>`,
  vue2: `<script>
import { Ellipsis } from 'yp-ui'
</script>

<template>
  <yp-ellipsis
    :line-clamp="2"
    :max-width="360"
    expand-trigger="click"
    :tooltip="false"
  >
    点击这段被省略的文本即可展开全文；再次点击可收起。此模式
    expandTrigger="click"，通常关闭 tooltip 以免与点击交互冲突。
  </yp-ellipsis>
</template>`,
  react: `import { Ellipsis } from 'yp-react'

export function Demo() {
  return (
    <>
      <Ellipsis
          lineClamp={2}
          maxWidth={360}
          expandTrigger="click"
          tooltip={false}
        >
          点击这段被省略的文本即可展开全文；再次点击可收起。此模式
          expandTrigger="click"，通常关闭 tooltip 以免与点击交互冲突。
        </Ellipsis>
    </>
  )
}`,
};

export const tooltipCodes: DemoCodes = {
  vue3: `<script setup>
import { Ellipsis, Space } from 'yp-plus'
</script>

<template>
  <YpSpace direction="vertical" style="width: 100%">
    <YpEllipsis :max-width="200" tooltip>
      默认溢出时用 Tooltip 展示完整内容。
    </YpEllipsis>
    <YpEllipsis :max-width="200" :tooltip="false">
      关闭 tooltip 后仅显示省略号，无悬停提示。
    </YpEllipsis>
    <YpEllipsis :max-width="200" tooltip-content="自定义提示文案">
      也可通过 tooltipContent 自定义提示。
    </YpEllipsis>
  </YpSpace>
</template>`,
  vue2: `<script>
import { Ellipsis, Space } from 'yp-ui'
</script>

<template>
  <yp-space direction="vertical" style="width: 100%">
    <yp-ellipsis :max-width="200" tooltip>
      默认溢出时用 Tooltip 展示完整内容。
    </yp-ellipsis>
    <yp-ellipsis :max-width="200" :tooltip="false">
      关闭 tooltip 后仅显示省略号，无悬停提示。
    </yp-ellipsis>
    <yp-ellipsis :max-width="200" tooltip-content="自定义提示文案">
      也可通过 tooltipContent 自定义提示。
    </yp-ellipsis>
  </yp-space>
</template>`,
  react: `import { Ellipsis, Space } from 'yp-react'

export function Demo() {
  return (
    <>
      <Space direction="vertical" style="width: 100%">
          <Ellipsis maxWidth={200} tooltip>
            默认溢出时用 Tooltip 展示完整内容。
          </Ellipsis>
          <Ellipsis maxWidth={200} tooltip={false}>
            关闭 tooltip 后仅显示省略号，无悬停提示。
          </Ellipsis>
          <Ellipsis maxWidth={200} tooltipContent="自定义提示文案">
            也可通过 tooltipContent 自定义提示。
          </Ellipsis>
        </Space>
    </>
  )
}`,
};
