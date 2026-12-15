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
</template>
