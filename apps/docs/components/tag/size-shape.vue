<template>
  <div class="demo-col">
    <div class="demo-row">
      <YpTag size="tiny">tiny</YpTag> <YpTag size="small">small</YpTag>
      <YpTag>medium</YpTag> <YpTag size="large">large</YpTag>
    </div>
    <div class="demo-row">
      <YpTag theme="primary">square</YpTag>
      <YpTag theme="primary" shape="round">round</YpTag>
      <YpTag theme="primary" round>round(=bool)</YpTag>
      <YpTag theme="primary" shape="mark">mark</YpTag>
    </div>
    <div class="demo-row">
      <YpTag theme="primary" hit>hit 描边</YpTag>
      <YpTag theme="primary" :bordered="false">borderless</YpTag>
      <YpTag theme="primary" strong>strong</YpTag>
    </div>
  </div>
</template>
