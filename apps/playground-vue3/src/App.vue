<template>
  <div class="page yp-reset">
    <h1>yp-plus (Vue 3)</h1>
    <p>对标 element-plus：npm i yp-plus</p>
    <div class="row">
      <YpButton theme="primary">主要</YpButton>
      <YpButton variant="outline">描边</YpButton>
      <YpButton variant="dashed">虚框</YpButton>
      <YpButton variant="text">文字</YpButton>
      <YpButton theme="primary" loading>加载</YpButton>
      <YpButton theme="danger" disabled>禁用</YpButton>
      <YpButton theme="primary" shape="round">圆角</YpButton>
      <YpButton theme="primary" shape="circle">
        <template #icon><span>+</span></template>
      </YpButton>
    </div>
  </div>
</template>

<style>
.page {
  padding: 32px;
}
.row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 16px;
}
</style>
