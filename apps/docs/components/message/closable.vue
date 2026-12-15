<template>
  <div class="demo-row">
    <YpButton @click="openClosable">可关闭</YpButton>
    <YpButton @click="openForever">不自动关闭</YpButton>
  </div>
</template>
<script setup lang="ts">
import { Message } from 'yp-plus'
function openClosable() { Message.open({ content: '可手动关闭的消息', type: 'info', showClose: true, }) }
function openForever() { Message.open({ content: 'duration=0，需手动关闭', type: 'warning', duration: 0, closable: true, }) }
</script>
<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>
