<template>
  <YpSpace direction="vertical" size="large">
    <YpSpace separator="|">
      <YpButton variant="text">链接</YpButton>
      <YpButton variant="text">链接</YpButton>
      <YpButton variant="text">链接</YpButton>
    </YpSpace>
    <YpSpace>
      <YpButton variant="text">首页</YpButton>
      <template #separator> <YpDivider direction="vertical" /> </template>
      <YpButton variant="text">文档</YpButton>
      <YpButton variant="text">组件</YpButton>
    </YpSpace>
  </YpSpace>
</template>
