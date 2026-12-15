<template>
  <div class="demo-col">
    <div class="demo-row">
      <YpTag color="#626aef">自定义色</YpTag>
      <YpTag color="#626aef" variant="solid">solid 自定义</YpTag>
      <YpTag color="#626aef" variant="outline">outline 自定义</YpTag>
      <YpTag
        :color="{
          color: '#e8f8f2',
          textColor: '#0d9c6d',
          borderColor: '#9fe0c5',
        }"
      >
        色对象
      </YpTag>
    </div>
    <div class="demo-row">
      <YpTag :max-width="120" title="超长文本会省略并可用 title 提示">
        默认超八个字超长文本标签超长省略文本标签
      </YpTag>
      <YpTag href="https://example.com" target="_blank" theme="primary"
        >链接标签</YpTag
      >
      <YpTag theme="primary"> <template #icon>●</template> 带图标 </YpTag>
    </div>
  </div>
</template>
