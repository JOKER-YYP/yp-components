<template>
  <YpSpace direction="vertical" size="large">
    <YpSpace :size="8">
      <YpButton size="sm">8px</YpButton> <YpButton size="sm">自定义</YpButton>
    </YpSpace>
    <YpSpace size="small">
      <YpButton size="sm">small</YpButton> <YpButton size="sm">8px</YpButton>
    </YpSpace>
    <YpSpace size="medium">
      <YpButton>medium</YpButton> <YpButton>16px</YpButton>
    </YpSpace>
    <YpSpace size="large">
      <YpButton>large</YpButton> <YpButton>24px</YpButton>
    </YpSpace>
    <YpSpace :size="[24, 8]" wrap style="max-width: 280px">
      <YpButton v-for="i in 6" :key="i" size="sm">项 {{ i }}</YpButton>
    </YpSpace>
  </YpSpace>
</template>
