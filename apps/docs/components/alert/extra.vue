<template>
  <div class="demo-col">
    <YpAlert
      type="info"
      title="无图标"
      description="showIcon=false"
      :show-icon="false"
    />
    <YpAlert type="success" title="自定义图标" description="icon 插槽" closable>
      <template #icon>👍</template>
    </YpAlert>
    <YpAlert type="warning" title="带操作" description="右侧操作区">
      <template #action>
        <a class="link" href="javascript:;">详情</a>
      </template>
    </YpAlert>
    <YpAlert type="danger" title="TD operation" message="操作区别名">
      <template #operation>
        <a class="link" href="javascript:;">重试</a>
      </template>
    </YpAlert>
  </div>
</template>
<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.link {
  color: inherit;
  font-weight: 600;
  text-decoration: none;
}
.link:hover {
  text-decoration: underline;
}
</style>
