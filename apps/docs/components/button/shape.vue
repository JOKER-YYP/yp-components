<template>
  <div class="demo-col">
    <div class="demo-row">
      <YpButton theme="primary" shape="rectangle">填充按钮</YpButton>
      <YpButton theme="primary" shape="square">
        <template #icon><span aria-hidden="true">+</span></template>
      </YpButton>
      <YpButton theme="primary" shape="round">填充按钮</YpButton>
      <YpButton theme="primary" shape="circle">
        <template #icon><span aria-hidden="true">+</span></template>
      </YpButton>
    </div>
    <div class="demo-row">
      <YpButton variant="outline" shape="rectangle">描边按钮</YpButton>
      <YpButton variant="outline" shape="square">
        <template #icon><span aria-hidden="true">+</span></template>
      </YpButton>
      <YpButton variant="outline" shape="round">描边按钮</YpButton>
      <YpButton variant="outline" shape="circle">
        <template #icon><span aria-hidden="true">+</span></template>
      </YpButton>
    </div>
  </div>
</template>
