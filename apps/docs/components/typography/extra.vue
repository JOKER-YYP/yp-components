<template>
  <div class="demo-col">
    <div class="demo-row">
      <YpText>Default</YpText> <YpText type="primary">Primary</YpText>
      <YpText type="secondary">Secondary</YpText>
      <YpText type="success">Success</YpText>
      <YpText type="warning">Warning</YpText>
      <YpText type="danger">Danger</YpText>
      <YpText theme="error">Error(=danger)</YpText>
      <YpText disabled>Disabled</YpText>
    </div>
    <div class="demo-row">
      <YpText strong>加粗</YpText> <YpText italic>斜体</YpText>
      <YpText underline>下划线</YpText> <YpText mark>标记</YpText>
      <YpText :mark="'#b5c7ff'">自定义标记色</YpText>
      <YpText code>code</YpText> <YpText keyboard>Keyboard</YpText>
      <YpText deleted type="danger">删除</YpText>
    </div>
    <div class="demo-row">
      <YpText size="large">Large</YpText>
      <YpText size="default">Default</YpText>
      <YpText size="small">Small</YpText> <YpText :depth="1">Depth 1</YpText>
      <YpText :depth="2">Depth 2</YpText> <YpText :depth="3">Depth 3</YpText>
    </div>
  </div>
</template>
