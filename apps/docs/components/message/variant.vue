<template>
  <div class="demo-row">
    <YpButton @click="openFilled">填充样式（默认）</YpButton>
    <YpButton @click="openPlain">描边样式 plain</YpButton>
    <YpButton @click="openPlainTypes">plain 各类型</YpButton>
  </div>
</template>
<script setup lang="ts">
import { Message } from 'yp-plus'
function openFilled() { Message.info('填充浅色底（默认）') }
function openPlain() { Message.open({ content: '白底描边样式（EP plain）', type: 'info', plain: true, }) }
function openPlainTypes() { Message.open({ content: '成功', type: 'success', variant: 'plain' }) 
Message.open({ content: '警告', type: 'warning', variant: 'plain' }) 
Message.open({ content: '错误', type: 'error', variant: 'plain' }) }
</script>
<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>
