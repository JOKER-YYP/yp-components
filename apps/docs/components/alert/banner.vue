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
</style>
