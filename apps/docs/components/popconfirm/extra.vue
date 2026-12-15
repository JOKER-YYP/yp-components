<template>
  <div class="demo-row">
    <YpPopconfirm
      title="提交审核？"
      description="提交后将进入审批流程，不可撤销"
      placement="bottom"
      ok-text="提交"
      cancel-text="算了"
    >
      <YpButton theme="primary">描述与文案</YpButton>
    </YpPopconfirm>
    <YpPopconfirm title="危险操作" theme="danger" confirm-button-text="删除">
      <YpButton theme="danger">危险主题</YpButton>
    </YpPopconfirm>
    <YpPopconfirm title="仅确认" :show-cancel="false" positive-text="知道了">
      <YpButton>隐藏取消</YpButton>
    </YpPopconfirm>
    <YpPopconfirm title="禁用态" disabled>
      <YpButton disabled>禁用</YpButton>
    </YpPopconfirm>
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
