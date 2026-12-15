<template>
  <div class="demo-col">
    <YpEmpty description="还没有任何记录">
      <YpButton theme="primary">创建一条</YpButton>
    </YpEmpty>
    <YpEmpty title="空空如也" description="可以用 action 插槽">
      <template #action> <YpButton>返回首页</YpButton> </template>
    </YpEmpty>
  </div>
</template>
<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 24px;
}
</style>
