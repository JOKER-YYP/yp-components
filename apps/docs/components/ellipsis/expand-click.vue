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
</template>
