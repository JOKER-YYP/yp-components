<template>
  <div class="demo-row">
    <YpPopover title="自定义内容" :width="280">
      <template #content>
        <p style="margin: 0 0 8px">可放表单、链接等交互内容。</p>
        <YpButton size="small" type="primary">操作</YpButton>
      </template>
      <YpButton>插槽内容</YpButton>
    </YpPopover>
    <YpPopover content="无箭头" :show-arrow="false">
      <YpButton>无箭头</YpButton>
    </YpPopover>
  </div>
</template>
<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>
