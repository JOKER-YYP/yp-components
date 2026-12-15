<template>
  <div class="demo-row">
    <YpButton @click="Message.info('这是一条普通提示')">普通提示</YpButton>
    <YpButton @click="Message.success('操作成功')">成功</YpButton>
    <YpButton @click="Message.warning('请注意')">警告</YpButton>
    <YpButton theme="danger" @click="Message.error('出错了')">错误</YpButton>
    <YpButton @click="Message.primary('主题色提示')">Primary</YpButton>
  </div>
</template>
<script setup lang="ts">
import { Message } from "yp-plus";
</script>
<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>
