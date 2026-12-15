<template>
  <YpSpace wrap style="max-width: 360px">
    <YpButton v-for="i in 12" :key="i" size="sm">按钮 {{ i }}</YpButton>
  </YpSpace>
</template>
