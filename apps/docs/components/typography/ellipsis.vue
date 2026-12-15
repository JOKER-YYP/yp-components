<script setup lang="ts">
const longText =
  "YP Design 排版组件支持单行与多行省略。当文本超出容器宽度或指定行数时显示省略号，并可配置展开 / 收起。";
</script>

<template>
  <div class="demo-col" style="max-width: 480px">
    <YpParagraph ellipsis>{{ longText }}</YpParagraph>
    <YpParagraph truncated>{{ longText }}</YpParagraph>
    <YpParagraph :line-clamp="2">{{ longText }}</YpParagraph>
    <YpParagraph :ellipsis="{ rows: 2, expandable: true, collapsible: true }">
      {{ longText }}
    </YpParagraph>
  </div>
</template>
