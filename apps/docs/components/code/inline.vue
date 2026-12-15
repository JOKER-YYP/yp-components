<script setup lang="ts"></script>

<template>
  <p class="para">
    安装依赖后引入
    <YpCode inline code="import { Code } from 'yp-plus'" />
    ，即可使用行内代码样式（ <YpCode inline code="inline" /> 与 Ant/TD
    Typography <YpCode inline code="code" /> ）。
  </p>
</template>
<style scoped>
.para {
  margin: 0;
  line-height: 1.8;
  color: var(--yp-color-text, #141a22);
}
</style>
