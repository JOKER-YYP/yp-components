<template>
  <div class="demo-col">
    <YpAlert type="success" title="成功提示" description="一切正常" />
    <YpAlert type="info" title="信息提示" description="这是一条普通信息" />
    <YpAlert type="warning" title="警告提示" description="请注意风险" />
    <YpAlert type="danger" title="错误提示" description="请检查后重试" />
    <YpAlert type="error" title="error → danger" description="别名映射" />
  </div>
</template>
<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>
